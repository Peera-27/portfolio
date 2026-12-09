type Vec3 = [number, number, number]
type Mesh = { vertices: number[]; indices: number[] }

export type Chapter = "intro" | "work" | "about" | "skills" | "contact"
export type WorldObject = {
  chapter: Chapter
  x: number
  y: number
  size: number
  pitch: number
  yaw: number
}

const TAU = Math.PI * 2
const mesh = (): Mesh => ({ vertices: [], indices: [] })
const cross = ([ax, ay, az]: Vec3, [bx, by, bz]: Vec3): Vec3 =>
  [ay * bz - az * by, az * bx - ax * bz, ax * by - ay * bx]

function unit([x, y, z]: Vec3): Vec3 {
  const length = Math.hypot(x, y, z)
  return [x / length, y / length, z / length]
}

function tube(target: Mesh, curve: (t: number) => Vec3, width: number, tone = 0, steps = 96, sides = 14) {
  const start = target.vertices.length / 9
  for (let step = 0; step <= steps; step++) {
    const t = step / steps * TAU
    const p = curve(t)
    const next = curve(t + 0.001)
    const tangent = unit([next[0] - p[0], next[1] - p[1], next[2] - p[2]])
    const normal = unit(cross(tangent, [0, 0, 1]))
    const bitangent = cross(tangent, normal)

    for (let side = 0; side <= sides; side++) {
      const theta = side / sides * TAU
      const direction = normal.map((value, axis) => value * Math.cos(theta) + bitangent[axis] * Math.sin(theta))
      target.vertices.push(...p.map((value, axis) => value + direction[axis] * width), ...direction, t, theta, tone)

      if (step < steps && side < sides) {
        const a = start + step * (sides + 1) + side
        const b = a + sides + 1
        target.indices.push(a, b, a + 1, a + 1, b, b + 1)
      }
    }
  }
}

function ring(target: Mesh, radius: number, width: number, pitch = 0, yaw = 0, z = 0, tone = 0) {
  tube(target, (t) => {
    const x = radius * Math.cos(t)
    const y = radius * Math.sin(t)
    return [
      x * Math.cos(yaw) + y * Math.sin(pitch) * Math.sin(yaw),
      y * Math.cos(pitch),
      z + y * Math.sin(pitch) * Math.cos(yaw) - x * Math.sin(yaw),
    ]
  }, width, tone)
}

function face(target: Mesh, corners: Vec3[], normal: Vec3, tone: number, phase = 0) {
  const start = target.vertices.length / 9
  corners.forEach((corner, index) => {
    const u = tone === 1 ? index % 2 : phase
    const v = index < 2 ? 0 : 1
    target.vertices.push(...corner, ...normal, u, v, tone)
  })
  target.indices.push(start, start + 1, start + 2, start + 2, start + 1, start + 3)
}

function box(target: Mesh, [x, y, z]: Vec3, [w, h, d]: Vec3, tone = 0, phase = 0) {
  const a = x - w / 2, b = x + w / 2
  const c = y - h / 2, e = y + h / 2
  const f = z - d / 2, g = z + d / 2
  face(target, [[a,c,g], [b,c,g], [a,e,g], [b,e,g]], [0,0,1], tone, phase)
  face(target, [[b,c,f], [a,c,f], [b,e,f], [a,e,f]], [0,0,-1], tone, phase)
  face(target, [[a,c,f], [a,c,g], [a,e,f], [a,e,g]], [-1,0,0], tone, phase)
  face(target, [[b,c,g], [b,c,f], [b,e,g], [b,e,f]], [1,0,0], tone, phase)
  face(target, [[a,e,g], [b,e,g], [a,e,f], [b,e,f]], [0,1,0], tone, phase)
  face(target, [[a,c,f], [b,c,f], [a,c,g], [b,c,g]], [0,-1,0], tone, phase)
}

function outline(target: Mesh, width: number, height: number, z: number, bar: number) {
  for (const sign of [-1, 1]) {
    box(target, [0, sign * height / 2, z], [width, bar, bar], 0.42)
    box(target, [sign * width / 2, 0, z], [bar, height, bar], 0.42)
  }
}

function buildMeshes(): Record<Chapter, Mesh> {
  const intro = mesh()
  const work = mesh()
  const about = mesh()
  const skills = mesh()
  const contact = mesh()
  // The 2:3 torus knot is the recurring form at the entrance.
  tube(intro, (t) => {
    const r = 1.14 + 0.47 * Math.cos(3 * t)
    return [r * Math.cos(2 * t), r * Math.sin(2 * t), 0.47 * Math.sin(3 * t)]
  }, 0.245, 0, 156, 24)
  ring(intro, 1.96, 0.013, 0.27, -0.18, -0.47, 0.62)

  ring(work, 1.66, 0.092, 0, 0, -0.32, 0.32)
  ring(work, 1.85, 0.018, 0, 0, -0.50, 0.68)
  const signal = [0.12, 0.22, 0.34, 0.29, 0.52, 0.76, 0.49, 0.94, 0.69, 1.12, 0.96, 0.54, 0.76, 1.04, 0.69, 0.39, 0.52, 0.28, 0.17]
  signal.forEach((height, index) => {
    box(work, [(index - 9) * 0.149, 0, 0.11], [0.075, height * 1.94, 0.20], 0.86, index * 0.53)
  })

  for (const z of [-0.84, -0.46, 0.02]) outline(about, 2.15, 2.66, z, 0.05)
  face(about, [[-0.94,-1.18,0.12], [0.94,-1.18,0.12], [-0.94,1.18,0.12], [0.94,1.18,0.12]], [0,0,1], 1)

  for (let layer = 0; layer < 5; layer++) {
    const y = (layer - 2) * 0.49
    box(skills, [0, y, 0], [2.75, 0.12, 1.63], 0.24 + layer * 0.1)
    for (let pin = 0; pin < 9; pin++) {
      box(skills, [(pin - 4) * 0.256, y + 0.01, 0.84], [0.075, 0.085, 0.19], 0.75)
    }
    box(skills, [-0.38, y + 0.14, 0.12], [0.74, 0.16, 0.7], 0.58)
    box(skills, [0.57, y + 0.09, -0.28], [0.41, 0.07, 0.36], 0.77)
  }

  ring(contact, 1.72, 0.11, 0.24, -0.49, 0, 0.24)
  ring(contact, 1.38, 0.071, -0.37, 0.25, 0.12, 0.42)
  ring(contact, 1.04, 0.051, 0.54, 0.32, 0.18, 0.58)
  tube(contact, (t) => [0.45 * Math.cos(t), 0.45 * Math.sin(t), 0.22 * Math.sin(t * 2)], 0.135, 0.08)
  return { intro, work, about, skills, contact }
}

const surfaceVert = `
  attribute vec3 aPosition, aNormal, aSurface;
  uniform vec4 uPlacement;
  uniform vec2 uAngles;
  uniform float uBeat;
  varying vec3 vPosition, vNormal, vSurface;

  vec3 rotate(vec3 p) {
    float cx = cos(uAngles.x), sx = sin(uAngles.x);
    float cy = cos(uAngles.y), sy = sin(uAngles.y);
    p = vec3(p.x, cx * p.y - sx * p.z, sx * p.y + cx * p.z);
    return vec3(cy * p.x + sy * p.z, p.y, -sy * p.x + cy * p.z);
  }

  void main() {
    vec3 p = aPosition;
    float bar = step(0.84, aSurface.z) * (1.0 - step(0.99, aSurface.z));
    p.y *= 1.0 + bar * sin(uBeat * 2.2 + aSurface.x) * 0.21;
    vPosition = rotate(p);
    vNormal = rotate(aNormal);
    vSurface = aSurface;
    float depth = 4.7 - vPosition.z;
    vec2 clip = vPosition.xy * uPlacement.zw + uPlacement.xy * depth;
    gl_Position = vec4(clip, -1.16 * vPosition.z + 0.4, depth);
  }
`

const surfaceFrag = `
  precision mediump float;
  uniform vec3 uTint;
  uniform vec2 uLight;
  uniform sampler2D uPortrait;
  uniform float uPhotoReady;
  varying vec3 vPosition, vNormal, vSurface;

  void main() {
    if (vSurface.z > 0.99) {
      if (uPhotoReady < 0.5) discard;
      vec3 photo = texture2D(uPortrait, vec2(vSurface.x, 1.0 - vSurface.y)).rgb;
      gl_FragColor = vec4(photo, 1.0);
      return;
    }
    vec3 normal = normalize(vNormal);
    vec3 view = normalize(vec3(0.0, 0.0, 4.7) - vPosition);
    vec3 reflection = reflect(-view, normal);
    float edge = pow(1.0 - max(0.0, dot(view, normal)), 2.2);
    vec3 key = normalize(vec3(-0.52 + uLight.x * 0.25, 0.73 + uLight.y * 0.18, 0.52));
    float softbox = pow(max(0.0, dot(reflection, key)), 9.0);
    float strip = exp(-39.0 * pow(reflection.x - 0.57, 2.0)) * smoothstep(-0.25, 0.42, reflection.y);
    float fill = 0.5 + 0.5 * reflection.y;
    float ridges = mix(0.95 + 0.05 * cos(vSurface.x * 92.0 + vSurface.y * 2.0), 1.0, step(0.15, vSurface.z));
    vec3 base = uTint * mix(0.18, 0.88, fill) * ridges;
    base = mix(base, mix(uTint * 0.35, vec3(0.76, 0.57, 0.48), fill), vSurface.z * 0.73);
    vec3 color = base + softbox * vec3(0.88, 0.67, 0.53);
    color += strip * vec3(0.38, 0.21, 0.16) + edge * uTint * 0.43;
    gl_FragColor = vec4(color, 1.0);
  }
`

const roomVert = `
  attribute vec2 aPoint;
  varying vec2 vPoint;
  void main() {
    vPoint = aPoint;
    gl_Position = vec4(aPoint, 0.0, 1.0);
  }
`

const roomFrag = `
  precision mediump float;
  uniform float uTravel, uAspect;
  uniform vec2 uLook;
  uniform vec3 uRoomTint;
  varying vec2 vPoint;

  void main() {
    vec2 p = vec2(vPoint.x * uAspect, vPoint.y);
    vec2 aim = vec2(0.24, 0.18) + uLook * 0.15;
    vec3 color = vec3(0.063, 0.049, 0.048);
    color += uRoomTint * (0.24 * exp(-1.3 * length(p - aim)));
    color += uRoomTint * (0.09 * exp(-1.9 * length(p + vec2(0.8, -0.42))));

    // Project a grid onto the floor plane, then move the camera along it.
    float floorHeight = 0.19 - p.y + uLook.y * 0.066;
    float depth = 1.0 / max(0.04, floorHeight);
    vec2 grid = vec2((p.x + uLook.x * 0.14) * depth * 1.9, depth * 2.3 + uTravel);
    vec2 cell = abs(fract(grid - 0.5) - 0.5);
    vec2 line = 1.0 - smoothstep(vec2(0.0), vec2(0.017 * depth, 0.021 * depth * depth), cell);
    float fade = smoothstep(0.29, 0.75, floorHeight) * (1.0 - smoothstep(1.03, 1.4, floorHeight));
    float edge = exp(-0.30 * abs(p.x));
    color += uRoomTint * max(line.x, line.y) * fade * edge * 0.37;

    float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
    color += (grain - 0.5) * 0.018;
    gl_FragColor = vec4(color, 1.0);
  }
`

const tints: Record<Chapter, Vec3> = {
  intro: [0.88, 0.25, 0.15],
  work: [0.89, 0.48, 0.28],
  about: [0.64, 0.36, 0.25],
  skills: [0.36, 0.58, 0.55],
  contact: [0.94, 0.33, 0.21],
}

function makeProgram(gl: WebGLRenderingContext, vert: string, frag: string) {
  const program = gl.createProgram()
  if (!program) return
  for (const [type, source] of [[gl.VERTEX_SHADER, vert], [gl.FRAGMENT_SHADER, frag]] as const) {
    const shader = gl.createShader(type)
    if (!shader) {
      gl.deleteProgram(program)
      return
    }
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    const ok = gl.getShaderParameter(shader, gl.COMPILE_STATUS)
    if (ok) gl.attachShader(program, shader)
    gl.deleteShader(shader)
    if (!ok) {
      gl.deleteProgram(program)
      return
    }
  }
  gl.linkProgram(program)
  if (gl.getProgramParameter(program, gl.LINK_STATUS)) return program
  gl.deleteProgram(program)
}

export function createPortfolioWorld(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl", { alpha: false, antialias: true, powerPreference: "low-power" })
  if (!gl) return
  const surface = makeProgram(gl, surfaceVert, surfaceFrag)
  const room = makeProgram(gl, roomVert, roomFrag)
  const vertices = gl.createBuffer(), elements = gl.createBuffer(), screen = gl.createBuffer()
  const texture = gl.createTexture()
  const dispose = () => {
    gl.deleteProgram(surface ?? null)
    gl.deleteProgram(room ?? null)
    gl.deleteBuffer(vertices)
    gl.deleteBuffer(elements)
    gl.deleteBuffer(screen)
    gl.deleteTexture(texture)
  }
  if (!surface || !room || !vertices || !elements || !screen || !texture) {
    dispose()
    return
  }

  const ranges = new Map<Chapter, { count: number; offset: number }>()
  const points: number[] = []
  const indices: number[] = []
  for (const [name, model] of Object.entries(buildMeshes()) as [Chapter, Mesh][]) {
    const base = points.length / 9
    ranges.set(name, { count: model.indices.length, offset: indices.length * 2 })
    points.push(...model.vertices)
    indices.push(...model.indices.map((index) => base + index))
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, vertices)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(points), gl.STATIC_DRAW)
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, elements)
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(indices), gl.STATIC_DRAW)
  gl.bindBuffer(gl.ARRAY_BUFFER, screen)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 3,-1, -1,3]), gl.STATIC_DRAW)
  gl.bindTexture(gl.TEXTURE_2D, texture)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 255]))
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)

  const point = gl.getAttribLocation(room, "aPoint")
  const roomUniform = ["uAspect", "uTravel", "uLook", "uRoomTint"].map((name) => gl.getUniformLocation(room, name))
  const surfaceAttributes = ["aPosition", "aNormal", "aSurface"].map((name) => gl.getAttribLocation(surface, name))
  const surfaceUniform = ["uPlacement", "uAngles", "uBeat", "uTint", "uLight", "uPhotoReady"].map((name) => gl.getUniformLocation(surface, name))
  let vw = 1, vh = 1
  let photoReady = false

  return {
    resize(width: number, height: number) {
      vw = Math.max(width, 1)
      vh = Math.max(height, 1)
      const ratio = Math.min(devicePixelRatio || 1, 1.5)
      canvas.width = Math.round(vw * ratio)
      canvas.height = Math.round(vh * ratio)
      gl.viewport(0, 0, canvas.width, canvas.height)
    },
    portrait(image: HTMLImageElement) {
      gl.bindTexture(gl.TEXTURE_2D, texture)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image)
      photoReady = true
    },
    draw(objects: WorldObject[], look: [number, number], travel: number, time: number, tint: Vec3) {
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
      gl.disable(gl.DEPTH_TEST)
      gl.useProgram(room)
      gl.bindBuffer(gl.ARRAY_BUFFER, screen)
      gl.enableVertexAttribArray(point)
      gl.vertexAttribPointer(point, 2, gl.FLOAT, false, 0, 0)
      gl.uniform1f(roomUniform[0], vw / vh)
      gl.uniform1f(roomUniform[1], travel)
      gl.uniform2fv(roomUniform[2], look)
      gl.uniform3fv(roomUniform[3], tint)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      gl.disableVertexAttribArray(point)

      gl.enable(gl.DEPTH_TEST)
      gl.useProgram(surface)
      gl.bindBuffer(gl.ARRAY_BUFFER, vertices)
      surfaceAttributes.forEach((attribute, index) => {
        gl.enableVertexAttribArray(attribute)
        gl.vertexAttribPointer(attribute, 3, gl.FLOAT, false, 36, index * 12)
      })
      gl.uniform1f(surfaceUniform[2], time)
      gl.uniform2fv(surfaceUniform[4], look)
      gl.uniform1f(surfaceUniform[5], Number(photoReady))
      for (const object of objects) {
        const range = ranges.get(object.chapter)!
        gl.uniform4f(surfaceUniform[0], 2 * object.x / vw - 1, 1 - 2 * object.y / vh, object.size * 2.2 / vw, object.size * 2.2 / vh)
        gl.uniform2f(surfaceUniform[1], object.pitch, object.yaw)
        gl.uniform3fv(surfaceUniform[3], tints[object.chapter])
        gl.drawElements(gl.TRIANGLES, range.count, gl.UNSIGNED_SHORT, range.offset)
      }
      surfaceAttributes.forEach((attribute) => gl.disableVertexAttribArray(attribute))
    },
    dispose,
  }
}