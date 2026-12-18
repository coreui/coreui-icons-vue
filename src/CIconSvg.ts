import { cloneVNode, defineComponent, h } from 'vue'

const CIconSvg = defineComponent({
  name: 'CIconSvg',
  props: {
    /**
     * Use for replacing default CIconSvg component classes. Prop is overriding the 'size' prop.
     */
    customClassName: [String, Array, Object],
    /**
     * The height attribute defines the vertical length of an icon.
     */
    height: Number,
    /**
     * Size of the icon. Available sizes: 'sm', 'lg', 'xl', 'xxl', '3xl...9xl', 'custom', 'custom-size'.
     */
    size: {
      type: String,
      validator: (value: string) => {
        return [
          'custom',
          'custom-size',
          'sm',
          'lg',
          'xl',
          'xxl',
          '3xl',
          '4xl',
          '5xl',
          '6xl',
          '7xl',
          '8xl',
          '9xl',
        ].includes(value)
      },
    },
    /**
     * Title tag content, also set as the svg's `aria-label` unless the svg has its own. An svg named by no `title`, `aria-label` or `aria-labelledby`, on the component or on the svg, gets `aria-hidden="true"`; an `aria-hidden` you pass on either wins.
     */
    title: String,
    /**
     * The width attribute defines the horizontal length of an icon.
     */
    width: Number,
  },
  setup(props, { attrs, slots }) {
    return () =>
      slots.default &&
      slots.default().map((slot) => {
        const own = slot.props || {}
        const named =
          props.title ||
          attrs['aria-label'] ||
          attrs['aria-labelledby'] ||
          own['aria-label'] ||
          own['aria-labelledby']
        const vnode = cloneVNode(slot, {
          ...(!named && own['aria-hidden'] === undefined && { 'aria-hidden': true }),
          ...(props.title && !own['aria-label'] && { 'aria-label': props.title }),
          class: [
            props.customClassName || [
              'icon',
              {
                [`icon-${props.size}`]: props.size,
                [`icon-custom-size`]: props.height || props.width,
              },
              attrs.class,
            ],
          ],
          height: props.height,
          focusable: 'false',
          role: 'img',
          width: props.width,
          ...attrs,
        })

        if (props.title && Array.isArray(vnode.children)) {
          vnode.children = [h('title', props.title), ...vnode.children]
        }

        return vnode
      })
  },
})
export { CIconSvg }
