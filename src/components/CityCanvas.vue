<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

const canvasContainer = ref<HTMLDivElement | null>(null)
let c: HTMLCanvasElement
let ctx: CanvasRenderingContext2D
let output_c: HTMLCanvasElement
let output_ctx: CanvasRenderingContext2D
let animationFrameId: number

const FRAME_TIME = 1000 / 60
const LIGHT_ROWS = 20
const LIGHT_ROW_DEPTH = 2
const LIGHT_SPACING = 0.6
const LIGHT_SIZE = 0.1
const LIGHT_SCATTER = 0.4
const BUILDING_ROWS = 80
const BUILDING_ROW_DEPTH = 0.6
const BUILDING_ROW_WIDTH = 100
const BUILDING_MIN_HEIGHT = 2
const BUILDING_MAX_HEIGHT = 5
const STACK_HEIGHT = 12
const STACK_THRESHOLD = 0.85
const STACK_LIGHT_CHANCE = 0.45
const STACK_LIGHT_SIZE = 0.15
const FADE_GRAY_VALUE = 30
const FADE_OFFSET = 0.3

const CAMERA = {
  x: 0,
  y: 12,
  z: 0,
  fov: 180,
  dist: 45,
  zSpeed: 0.012,
}

const VP_OFS = {
  x: 0.5,
  y: 0.42,
}

let _dt = 0
let _ft = 0

const RNG = {
  seed: 1,
  random() {
    const x = Math.sin(this.seed++) * 10000
    return x - Math.floor(x)
  },
  randomInRange(min: number, max: number) {
    return Math.floor(this.random() * (max - min + 1)) + min
  }
}

const PAL = ['black', '#111', '#113', 'white', 'silver', '#f88', 'orange', 'oldlace', '#569']
const getRandomFromPalette = () => PAL[RNG.randomInRange(0, PAL.length - 1)]

const renderVars: any = {
  vPointX: 0,
  vPointY: 0,
  rowScreenX: 0,
  closestLightRow: 0,
  rowZ: 0,
  rowRelativeZ: 0,
  scalingFactor: 0,
  rowScreenWidth: 0,
  rowScreenHeight: 0,
  rowScreenY: 0,
  rowScreenLightSpacing: 0,
  rowLightCount: 0,
  lightSize: 0,
  lightHalfSize: 0,
  lightScreenX: 0,
  lightScreenY: 0,
  closestBuildingRow: 0,
  rowBuildingCount: 0,
  rowBuildingScreenWidth: 0,
  rowShade: 0,
  rowStyleString: '',
  lightData: [],
  isStack: false,
  buildingHeight: 0,
  buildingScreenHeight: 0,
  buildingScreenX: 0,
  buildingScreenY: 0,
  lightColor: 0,
}

function update() {
  CAMERA.z += CAMERA.zSpeed
}

function render() {
  renderVars.vPointX = Math.floor(c.width * VP_OFS.x)
  renderVars.vPointY = Math.floor(c.height * VP_OFS.y)
  renderVars.rowScreenX = CAMERA.x + renderVars.vPointX

  ctx.clearRect(0, 0, c.width, c.height)
  output_ctx.clearRect(0, 0, output_c.width, output_c.height)

  renderVars.closestLightRow = Math.floor(CAMERA.z / LIGHT_ROW_DEPTH)

  for (let i = 0; i < LIGHT_ROWS; i++) {
    renderVars.rowZ = (renderVars.closestLightRow * LIGHT_ROW_DEPTH) + (LIGHT_ROW_DEPTH * i)
    renderVars.rowRelativeZ = renderVars.rowZ - CAMERA.z

    if (renderVars.rowRelativeZ <= 0 || renderVars.rowRelativeZ > CAMERA.dist) continue

    renderVars.scalingFactor = CAMERA.fov / renderVars.rowRelativeZ
    renderVars.rowScreenY = CAMERA.y * renderVars.scalingFactor + renderVars.vPointY

    if (renderVars.rowScreenY > c.height) continue

    renderVars.rowScreenLightSpacing = LIGHT_SPACING * renderVars.scalingFactor
    renderVars.rowLightCount = c.width / renderVars.rowScreenLightSpacing

    RNG.seed = renderVars.rowZ * 0.573

    for (let j = 0; j < renderVars.rowLightCount; j++) {
      renderVars.lightSize = RNG.random() * (LIGHT_SIZE * renderVars.scalingFactor)
      renderVars.lightHalfSize = renderVars.lightSize * 0.5

      renderVars.lightScreenX = (j * renderVars.rowScreenLightSpacing) + 
                              (RNG.random() * LIGHT_SCATTER * renderVars.scalingFactor) - 
                              renderVars.lightHalfSize
      renderVars.lightScreenY = (renderVars.rowScreenY + 
                              (RNG.random() * LIGHT_SCATTER) * renderVars.scalingFactor) - 
                              renderVars.lightHalfSize

      if (renderVars.lightScreenX < 0 || renderVars.lightScreenX > c.width || renderVars.lightScreenY > c.height) {
        getRandomFromPalette()
        continue
      }

      ctx.fillStyle = getRandomFromPalette()
      ctx.fillRect((renderVars.rowScreenX + renderVars.lightScreenX), renderVars.lightScreenY, renderVars.lightSize, renderVars.lightSize)
      ctx.fillRect((renderVars.rowScreenX - renderVars.lightScreenX), renderVars.lightScreenY, renderVars.lightSize, renderVars.lightSize)
    }
  }

  renderVars.closestBuildingRow = Math.floor(CAMERA.z / BUILDING_ROW_DEPTH)

  for (let i = BUILDING_ROWS; i > 0; i--) {
    renderVars.rowZ = (renderVars.closestBuildingRow * BUILDING_ROW_DEPTH) + (BUILDING_ROW_DEPTH * i)
    renderVars.rowRelativeZ = renderVars.rowZ - CAMERA.z

    if (renderVars.rowRelativeZ <= 0 || renderVars.rowRelativeZ > CAMERA.dist) continue

    renderVars.scalingFactor = CAMERA.fov / renderVars.rowRelativeZ
    renderVars.rowScreenWidth = BUILDING_ROW_WIDTH * renderVars.scalingFactor
    renderVars.rowScreenHeight = BUILDING_MAX_HEIGHT * renderVars.scalingFactor
    
    renderVars.rowScreenX = CAMERA.x * renderVars.scalingFactor + renderVars.vPointX - (renderVars.rowScreenWidth * 0.5)
    renderVars.rowScreenY = CAMERA.y * renderVars.scalingFactor + renderVars.vPointY - renderVars.rowScreenHeight

    RNG.seed = renderVars.rowZ
    renderVars.rowBuildingCount = RNG.randomInRange(20, 70)
    renderVars.rowBuildingScreenWidth = renderVars.rowScreenWidth / renderVars.rowBuildingCount
    renderVars.rowShade = Math.round(FADE_GRAY_VALUE * (renderVars.rowRelativeZ / CAMERA.dist - FADE_OFFSET))
    renderVars.rowStyleString = `rgb(${renderVars.rowShade},${renderVars.rowShade},${renderVars.rowShade})`

    renderVars.lightData.length = 0
    ctx.fillStyle = renderVars.rowStyleString

    for (let j = 0; j < renderVars.rowBuildingCount; j++) {
      renderVars.isStack = false
      renderVars.buildingHeight = Math.max(BUILDING_MIN_HEIGHT, RNG.random() * BUILDING_MAX_HEIGHT)

      if (renderVars.buildingHeight > (BUILDING_MAX_HEIGHT * STACK_THRESHOLD)) {
        renderVars.isStack = true
        renderVars.buildingHeight = (STACK_HEIGHT * 0.6 + (RNG.random() * 0.4))
      }

      renderVars.buildingScreenHeight = renderVars.buildingHeight * renderVars.scalingFactor
      renderVars.buildingScreenX = renderVars.rowScreenX + (j * renderVars.rowBuildingScreenWidth)
      renderVars.buildingScreenY = renderVars.rowScreenY + renderVars.rowScreenHeight - renderVars.buildingScreenHeight

      ctx.fillRect(renderVars.buildingScreenX, renderVars.buildingScreenY, Math.ceil(renderVars.rowBuildingScreenWidth), renderVars.buildingScreenHeight)

      if (renderVars.isStack && RNG.random() < STACK_LIGHT_CHANCE) {
        renderVars.lightSize = RNG.random() * (STACK_LIGHT_SIZE * renderVars.scalingFactor)
        const colorRand = RNG.random()
        if (colorRand > 0.7) renderVars.lightColor = 'white'
        else if (colorRand > 0.3) renderVars.lightColor = 'red'
        else if (colorRand > 0.15) renderVars.lightColor = 'orange'
        else renderVars.lightColor = 'oldlace'
        
        renderVars.lightData.push(renderVars.buildingScreenX, renderVars.buildingScreenY, renderVars.lightSize, renderVars.lightColor)
      }
    }

    for (let j = 0; j < renderVars.lightData.length; j += 4) {
      const bX = renderVars.lightData[j]
      const bY = renderVars.lightData[j + 1]
      const lS = renderVars.lightData[j + 2]
      const lH = lS * 0.5
      const lC = renderVars.lightData[j + 3]

      ctx.fillStyle = lC
      ctx.fillRect(bX - lH, bY - lH, lS, lS)
      ctx.fillRect(bX + renderVars.rowBuildingScreenWidth - lH, bY - lH, lS, lS)
    }
  }

  output_ctx.drawImage(c, 0, 0)
}

function frame() {
  animationFrameId = requestAnimationFrame(frame)
  _ft = Date.now()
  update()
  if (_ft - _dt > FRAME_TIME) {
    render()
    _dt = _ft
  }
}

const handleResize = () => {
  output_c.width = c.width = window.innerWidth
  output_c.height = c.height = window.innerHeight
}

onMounted(() => {
  _dt = _ft = Date.now()
  
  c = document.createElement('canvas')
  ctx = c.getContext('2d')!
  
  output_c = document.createElement('canvas')
  output_ctx = output_c.getContext('2d')!
  
  output_c.width = c.width = window.innerWidth
  output_c.height = c.height = window.innerHeight
  
  if (canvasContainer.value) {
    canvasContainer.value.appendChild(output_c)
  }
  
  window.addEventListener('resize', handleResize)
  frame()
})

onUnmounted(() => {
  cancelAnimationFrame(animationFrameId)
  window.removeEventListener('resize', handleResize)
})
</script>

<template>
  <div class="city-canvas-wrapper fixed inset-0 w-full h-full overflow-hidden z-0">
    <div ref="canvasContainer" class="canvas-container w-full h-full"></div>
    <div class="vignette"></div>
  </div>
</template>

<style scoped>
.city-canvas-wrapper {
  background: black;
  background-image: linear-gradient(black 20%, #101 30%, #211 40%, #070702 52%, #000 90%, #000 100%);
  background-repeat: no-repeat;
  background-size: cover;
}

.canvas-container :deep(canvas) {
  background: transparent;
  display: block;
  width: 100%;
  height: 100%;
}

.vignette {
  background-image: linear-gradient(to bottom, transparent 80%, black 100%);
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 50;
  pointer-events: none;
}
</style>
