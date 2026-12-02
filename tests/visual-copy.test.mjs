import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const root = new URL('../', import.meta.url)

async function source(relativePath) {
  return readFile(new URL(relativePath, root), 'utf8')
}

test('captcha field keeps English as the default and scopes Chinese copy to zh-CN', async () => {
  const component = [
    await source('components/inquiry-captcha-field.tsx'),
    await source('app/api/captcha/route.ts'),
    await source('lib/inquiry-captcha.ts'),
  ].join('\n')
  assert.match(component, /locale = 'en'/)
  assert.match(component, /locale === 'zh-CN'/)
  assert.match(component, /图片验证码/)
  assert.match(component, /Security check/)
  assert.match(component, /Enter the 4-character code/)
  assert.match(component, /Refresh code/)
  assert.match(component, /sm:w-64/)
})

test('product-family cards use a balanced three-column desktop grid and product counts', async () => {
  const component = await source('components/home/catalogue-sections.tsx')
  assert.match(component, /lg:grid-cols-3/)
  assert.doesNotMatch(component, /lg:grid-cols-4/)
  assert.match(component, /count === 1 \? 'product' : 'products'/)
  assert.doesNotMatch(component, /catalogue items?/)
})

test('database product families receive professional buyer-facing presentation copy for seven core business lines', async () => {
  const loader = await source('lib/products-db.ts')
  for (const copy of [
    'Custom Automation Equipment',
    'Standard Products: Tightening & Feeding',
    'UAV & Vehicle-Mounted Tablets',
    'Robotic System Integration',
    'Forming Machines \\(Standard Equipment\\)',
    'Batch Heavy Machining & OEM Processing',
    'Control Software, Electrical Cabinets & Technical Services',
  ]) {
    assert.match(loader, new RegExp(copy))
  }
  assert.doesNotMatch(loader, /Explore \$\{.*\} from JUFTECH/)
  assert.match(loader, /familyName: \(locale === 'zh-CN' \? FAMILY_PRESENTATION_ZH : FAMILY_PRESENTATION\)\[normalizedFamily\]\?\.name \|\| row\.category/)
})

test('fallback product families mirror the seven core business lines and hero slides separate UAV tablets from forming machines', async () => {
  const fallback = await source('lib/site-data.ts')
  const zhMessages = await source('lib/messages.ts')
  for (const slug of [
    'non-standard-automated-customized-equipment',
    'standard-tightening-feeding',
    'unmanned-aerial-vehicle-onboard-control-tablet',
    'robot-system-integration',
    'forming-machine',
    'heavy-machinery-processing',
    'outsourcing-services-for-control-software-plc-labview-c',
  ]) {
    assert.match(fallback, new RegExp(`slug: '${slug}'`))
  }
  assert.match(fallback, /\{ value: '7', label: 'Core business lines'/)
  assert.doesNotMatch(fallback, /Machined Parts for UAV Tablets and Forming Equipment/)
  assert.doesNotMatch(zhMessages, /无人机平板与成型机加工配件/)
  assert.match(fallback, /site-assets\/jufauto\/banner\/en-banner-1\.png/)
  assert.match(fallback, /site-assets\/jufauto\/banner\/en-banner-4\.png/)
  assert.match(fallback, /id: 'custom-automation'/)
  assert.match(fallback, /id: 'robot-integration'/)
  assert.match(fallback, /id: 'heavy-machinery-parts'/)
  assert.match(zhMessages, /site-assets\/jufauto\/banner\/zh-banner-1\.png/)
  assert.match(zhMessages, /site-assets\/jufauto\/banner\/zh-banner-4\.png/)
  assert.match(zhMessages, /非标自动化定制设备与产线集成/)
  assert.match(zhMessages, /机器人系统集成与自动化单元/)
  assert.match(zhMessages, /现货配件与批量 OEM 定制机加工/)
  assert.match(zhMessages, /存量产线升级与瓶颈工位改造/)
  assert.match(zhMessages, /皮带成型机与模压成型机/)
  assert.match(zhMessages, /非标自动化，定制设备/)
  assert.match(zhMessages, /自动化产线设备升级、精益生产/)
  assert.match(zhMessages, /控制软件、电柜与技术服务/)
  assert.doesNotMatch(zhMessages, /东南亚/)
  assert.doesNotMatch(fallback, /Southeast Asia/i)
  const spotlight = await source('components/home/engineering-sections.tsx')
  assert.match(spotlight, /自动化产线升级｜精益生产升级 一站式解决方案/)
  assert.match(spotlight, /汽车零部件产线升级/)
  assert.match(spotlight, /3C 电子自动化产线升级/)
  assert.match(spotlight, /光伏产线自动化升级/)
  assert.match(spotlight, /新能源锂电 \/ 储能产线升级/)
  assert.match(spotlight, /纺织设备自动化升级/)
  assert.doesNotMatch(spotlight, /东南亚|Southeast Asia|越南|马来西亚/)
  const solZhIdx1 = zhMessages.indexOf("slug: 'assembly-and-fastening'")
  const solZhIdx2 = zhMessages.indexOf("slug: 'production-line-upgrade'")
  const solZhIdx3 = zhMessages.indexOf("slug: 'control-software-cabinet-services'")
  assert.ok(solZhIdx1 > 0 && solZhIdx1 < solZhIdx2 && solZhIdx2 < solZhIdx3, 'Chinese solutions must be ordered: custom automation -> line upgrade -> control/cabinet')
  const solEnIdx1 = fallback.indexOf("slug: 'assembly-and-fastening'")
  const solEnIdx2 = fallback.indexOf("slug: 'production-line-upgrade'")
  const solEnIdx3 = fallback.indexOf("slug: 'control-software-cabinet-services'")
  assert.ok(solEnIdx1 > 0 && solEnIdx1 < solEnIdx2 && solEnIdx2 < solEnIdx3, 'English solutions must be ordered: custom automation -> line upgrade -> control/cabinet')
  assert.match(zhMessages, /site-assets\/jufauto\/solutions\/custom-automation-v2\.jpg/)
  assert.match(zhMessages, /control-cabinet-20261201\/cabinet-01\.jpg/)
  const hero = await source('components/home/hero-carousel.tsx')
  assert.match(hero, /max-w-full/)
  assert.match(hero, /w-4 items-center justify-center/)
  assert.match(hero, /slide\.artworkOnly/)
})
