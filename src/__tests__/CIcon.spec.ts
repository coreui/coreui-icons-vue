import { mount } from '@vue/test-utils'
import { defineComponent, h, ref } from 'vue'
import { CIcon, CIconSvg } from './../'

describe('CIcon', () => {
  it('renders svg with class="icon"', () => {
    const container = mount(CIcon)
    expect(container.find('svg').classes('icon')).toBe(true)
  })

  // it('renders svg with icon', () => {
  //   const { container } = mount(<CIcon icon={cifAu} />)
  //   expect(container.firstChild).toContain(cifAu[1])
  // //   expect(render()).toContain(cifAu)
  // })

  it('renders svg with size', () => {
    const container = mount(CIcon, { props: { size: 'xl' } })
    expect(container.find('svg').classes('icon-xl')).toBe(true)
  })

  it('renders svg with custom size', () => {
    const container = mount(CIcon, { props: { height: 20 } })
    expect(container.find('svg').classes('icon-custom-size')).toBe(true)
  })

  it('renders no text in the svg without a title', () => {
    const container = mount(CIcon, {
      props: { icon: ['64 64', '<path d="M0 0h64v64H0z"></path>'] },
    })
    expect(container.find('svg').html()).not.toContain('undefined')
    expect(container.find('svg title').exists()).toBe(false)
  })

  it('renders no text in the svg for an icon missing from icons', () => {
    const container = mount(CIcon, {
      props: { icon: 'cil-missing' },
      global: { provide: { icons: {} } },
    })
    expect(container.find('svg').element.innerHTML).toBe('')
  })

  it('renders no text in the svg without an icon', () => {
    const container = mount(CIcon)
    expect(container.find('svg').element.innerHTML).toBe('')
  })

  it('renders the title in the svg', () => {
    const container = mount(CIcon, {
      props: { icon: ['64 64', '<path d="M0 0h64v64H0z"></path>'], title: 'Flag' },
    })
    expect(container.find('svg title').text()).toBe('Flag')
  })

  it('renders markup in the title as text', () => {
    const container = mount(CIcon, {
      props: { icon: ['64 64', '<path d="M0 0h64v64H0z"></path>'], title: '<b>A</b> &amp; B' },
    })
    expect(container.find('svg title').text()).toBe('<b>A</b> &amp; B')
    expect(container.find('svg b').exists()).toBe(false)
  })

  it('hides the svg from assistive technologies without a title', () => {
    const container = mount(CIcon, {
      props: { icon: ['64 64', '<path d="M0 0h64v64H0z"></path>'] },
    })
    expect(container.find('svg').attributes('aria-hidden')).toBe('true')
  })

  it('hides the svg with use from assistive technologies without a title', () => {
    const container = mount(CIcon, { props: { use: '#cil-flag' } })
    expect(container.find('svg').attributes('aria-hidden')).toBe('true')
  })

  it('exposes the svg named by its title', () => {
    const container = mount(CIcon, {
      props: { icon: ['64 64', '<path d="M0 0h64v64H0z"></path>'], title: 'Flag' },
    })
    expect(container.find('svg').attributes('aria-hidden')).toBeUndefined()
    expect(container.find('svg').attributes('role')).toBe('img')
    expect(container.find('svg').attributes('aria-label')).toBe('Flag')
  })

  it('exposes the svg with use named by its title', () => {
    const container = mount(CIcon, { props: { title: 'Flag', use: '#cil-flag' } })
    expect(container.find('svg').attributes('aria-hidden')).toBeUndefined()
    expect(container.find('svg title').text()).toBe('Flag')
    expect(container.find('svg title + use').attributes('href')).toBe('#cil-flag')
    expect(container.find('svg').attributes('aria-label')).toBe('Flag')
  })

  it('updates aria-hidden and the title when the title changes', async () => {
    const container = mount(CIcon, {
      props: { icon: ['64 64', '<path d="M0 0h64v64H0z"></path>'] },
    })
    await container.setProps({ title: 'Flag' })
    expect(container.find('svg').attributes('aria-hidden')).toBeUndefined()
    expect(container.find('svg title').text()).toBe('Flag')
    await container.setProps({ title: undefined })
    expect(container.find('svg').attributes('aria-hidden')).toBe('true')
    expect(container.find('svg').attributes('aria-label')).toBeUndefined()
    expect(container.find('svg title').exists()).toBe(false)
  })

  it.each(['aria-label', 'aria-labelledby'])('exposes the svg named by %s', (attribute) => {
    const container = mount(CIcon, { attrs: { [attribute]: 'Flag' } })
    expect(container.find('svg').attributes('aria-hidden')).toBeUndefined()
    expect(container.find('svg').attributes(attribute)).toBe('Flag')
  })

  it('updates aria-hidden when aria-label changes', async () => {
    const container = mount(CIcon)
    await container.setProps({ 'aria-label': 'Flag' } as any)
    expect(container.find('svg').attributes('aria-hidden')).toBeUndefined()
    await container.setProps({ 'aria-label': undefined } as any)
    expect(container.find('svg').attributes('aria-hidden')).toBe('true')
  })

  it('lets aria-label override the title', () => {
    const container = mount(CIcon, { props: { title: 'Flag' }, attrs: { 'aria-label': 'Banner' } })
    expect(container.find('svg').attributes('aria-label')).toBe('Banner')
  })

  it('lets aria-hidden be overridden', () => {
    const container = mount(CIcon, { attrs: { 'aria-hidden': 'false' } })
    expect(container.find('svg').attributes('aria-hidden')).toBe('false')
  })

  it('renders svg with className', () => {
    const container = mount(CIcon, { props: { class: 'icon-test' } })
    expect(container.find('svg').classes('icon-test')).toBe(true)
  })

  // it('renders <svg> with <use>', () => {
  //   const { container } = mount(<CIcon use="xxx" />)
  //   expect(container.firstChild?.firstChild).toContain('<use href="xxx" />')
  // })
})

const svg =
  (props = {}) =>
  () =>
    h('svg', { viewBox: '0 0 64 64', ...props }, [
      h('path', { d: 'M0 0h64v64H0z' }),
      h('circle', { r: 8 }),
    ])

describe('CIconSvg', () => {
  it('hides the svg from assistive technologies without a title', () => {
    const container = mount(CIconSvg, { slots: { default: svg() } })
    expect(container.find('svg').attributes('aria-hidden')).toBe('true')
    expect(container.find('svg').attributes('aria-label')).toBeUndefined()
  })

  it('exposes the svg named by its title', () => {
    const container = mount(CIconSvg, { props: { title: 'Logo' }, slots: { default: svg() } })
    const element = container.find('svg').element
    expect(element.getAttribute('aria-hidden')).toBeNull()
    expect(element.getAttribute('role')).toBe('img')
    expect(element.getAttribute('aria-label')).toBe('Logo')
    expect(element.firstElementChild?.tagName).toBe('title')
    expect(element.firstElementChild?.textContent).toBe('Logo')
    expect(element.querySelectorAll('path, circle')).toHaveLength(2)
  })

  it('keeps the children of the svg without a title', () => {
    const container = mount(CIconSvg, { slots: { default: svg() } })
    expect(container.find('svg').element.innerHTML).toBe(
      '<path d="M0 0h64v64H0z"></path><circle r="8"></circle>',
    )
  })

  it('updates aria-hidden and the title when the title changes', async () => {
    const container = mount(CIconSvg, { slots: { default: svg() } })
    await container.setProps({ title: 'Logo' })
    await container.setProps({ title: 'Brand' })
    expect(container.find('svg').attributes('aria-hidden')).toBeUndefined()
    expect(container.findAll('title').map((title) => title.text())).toEqual(['Brand'])
    await container.setProps({ title: undefined })
    expect(container.find('svg').attributes('aria-hidden')).toBe('true')
    expect(container.find('svg').attributes('aria-label')).toBeUndefined()
    expect(container.find('title').exists()).toBe(false)
    expect(container.findAll('path, circle')).toHaveLength(2)
  })

  it('keeps the ref of the svg with a title', () => {
    const element = ref()
    mount(
      defineComponent({
        setup: () => () =>
          h(CIconSvg, { title: 'Logo' }, () => h('svg', { ref: element }, [h('path')])),
      }),
    )
    expect(element.value?.tagName).toBe('svg')
  })

  it.each(['aria-label', 'aria-labelledby'])('exposes the svg named by %s', (attribute) => {
    const container = mount(CIconSvg, { attrs: { [attribute]: 'Logo' }, slots: { default: svg() } })
    expect(container.find('svg').attributes('aria-hidden')).toBeUndefined()
    expect(container.find('svg').attributes(attribute)).toBe('Logo')
  })

  it.each(['aria-label', 'aria-labelledby'])('keeps %s of the svg itself', (attribute) => {
    const container = mount(CIconSvg, { slots: { default: svg({ [attribute]: 'Logo' }) } })
    expect(container.find('svg').attributes('aria-hidden')).toBeUndefined()
    expect(container.find('svg').attributes(attribute)).toBe('Logo')
  })

  it('lets aria-label override the title', () => {
    const container = mount(CIconSvg, {
      attrs: { 'aria-label': 'Brand' },
      props: { title: 'Logo' },
      slots: { default: svg() },
    })
    expect(container.find('svg').attributes('aria-label')).toBe('Brand')
    expect(container.find('title').text()).toBe('Logo')
  })

  it('keeps aria-hidden of the svg itself', () => {
    const container = mount(CIconSvg, { slots: { default: svg({ 'aria-hidden': 'false' }) } })
    expect(container.find('svg').attributes('aria-hidden')).toBe('false')
  })

  it('keeps aria-label of the svg itself over the title', () => {
    const container = mount(CIconSvg, {
      props: { title: 'Logo' },
      slots: { default: svg({ 'aria-label': 'Brand' }) },
    })
    expect(container.find('svg').attributes('aria-label')).toBe('Brand')
    expect(container.find('title').text()).toBe('Logo')
  })

  it('names an svg filled with innerHTML without adding a title', () => {
    const container = mount(CIconSvg, {
      props: { title: 'Logo' },
      slots: { default: () => h('svg', { innerHTML: '<path d="M0 0h64v64H0z"></path>' }) },
    })
    expect(container.find('svg').attributes('aria-label')).toBe('Logo')
    expect(container.find('svg').element.innerHTML).toBe('<path d="M0 0h64v64H0z"></path>')
  })

  it('updates the title of an svg from a compiled template', async () => {
    const container = mount(
      defineComponent({
        components: { CIconSvg },
        props: { d: String, title: String },
        template: '<CIconSvg :title="title"><svg v-if="d"><path :d="d" /></svg></CIconSvg>',
      }),
      { props: { d: 'M0 0', title: 'Logo' } },
    )
    await container.setProps({ d: 'M1 1', title: 'Brand' })
    expect(container.findAll('title').map((title) => title.text())).toEqual(['Brand'])
    expect(container.find('path').attributes('d')).toBe('M1 1')
  })

  it('lets aria-hidden be overridden', () => {
    const container = mount(CIconSvg, {
      attrs: { 'aria-hidden': 'false' },
      slots: { default: svg() },
    })
    expect(container.find('svg').attributes('aria-hidden')).toBe('false')
  })
})
