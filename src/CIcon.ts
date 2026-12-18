import { computed, defineComponent, h, inject, PropType, ref, watch } from 'vue'

const CIcon = defineComponent({
  name: 'CIcon',
  props: {
    /**
     * Use `:icon="..."` instead of
     *
     * @deprecated since version 3.0
     */
    content: {
      type: [String, Array],
      default: undefined,
      required: false,
    },
    /**
     * Use for replacing default CIcon component classes. Prop is overriding the 'size' prop.
     */
    customClassName: {
      type: [String, Array, Object],
      default: undefined,
      required: false,
    },
    /**
     * Name of the icon placed in React object or SVG content.
     */
    icon: {
      type: [String, Array] as PropType<string | string[]>,
      default: undefined,
      required: false,
    },
    /**
     * Use `icon="..."` instead of
     *
     * @deprecated since version 3.0
     */
    name: {
      type: String,
      default: undefined,
      required: false,
    },
    /**
     * Size of the icon. Available sizes: 'sm', 'lg', 'xl', 'xxl', '3xl...9xl', 'custom', 'custom-size'.
     */
    size: {
      type: String,
      default: undefined,
      required: false,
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
     * Title tag content.
     */
    title: {
      type: String,
      default: undefined,
      required: false,
    },
    /**
     * If defined component will be rendered using 'use' tag.
     */
    use: {
      type: String,
      default: undefined,
      required: false,
    },
  },
  setup(props, { attrs }) {
    const icons: any = inject('icons')
    const _icon = ref(props.icon || props.content || props.name)

    watch(
      () => props.icon,
      () => {
        _icon.value = props.icon
      },
    )

    const toCamelCase = (str: string) => {
      return str
        .replace(/([-_][a-z0-9])/gi, ($1) => {
          return $1.toUpperCase()
        })
        .replace(/-/gi, '')
    }

    const iconName = computed(() =>
      _icon.value && typeof _icon.value === 'string'
        ? _icon.value.includes('-')
          ? toCamelCase(_icon.value)
          : _icon.value
        : '',
    )

    const titleCode = computed(() =>
      props.title
        ? `<title>${props.title.replace(/[&<]/g, (character) => `&#${character.charCodeAt(0)};`)}</title>`
        : '',
    )

    const ariaHidden = () =>
      props.title || attrs['aria-label'] || attrs['aria-labelledby'] ? undefined : 'true'

    const code = computed(() =>
      Array.isArray(_icon.value)
        ? _icon.value
        : typeof _icon.value === 'string' && iconName.value && icons[iconName.value]
          ? icons[iconName.value]
          : '',
    )

    const iconCode = computed(() =>
      Array.isArray(code.value) ? code.value[1] || code.value[0] : code.value,
    )

    const scale = Array.isArray(code.value) && code.value.length > 1 ? code.value[0] : '64 64'

    const viewBox = attrs.viewBox || `0 0 ${scale}`

    const size = () => {
      const addCustom = !props.size && (attrs.width || attrs.height)
      return props.size === 'custom' || addCustom ? 'custom-size' : props.size
    }

    const classNames = (() => {
      return [props.customClassName || ['icon', { [`icon-${size()}`]: size() }], attrs.class]
    })()

    return () =>
      props.use
        ? h(
            'svg',
            {
              'aria-hidden': ariaHidden(),
              'aria-label': props.title || undefined,
              ...attrs,
              xmlns: 'http://www.w3.org/2000/svg',
              class: classNames,
              role: 'img',
            },
            props.title
              ? [h('title', props.title), h('use', { href: props.use })]
              : h('use', { href: props.use }),
          )
        : h('svg', {
            'aria-hidden': ariaHidden(),
            'aria-label': props.title || undefined,
            ...attrs,
            xmlns: 'http://www.w3.org/2000/svg',
            class: classNames,
            viewBox: viewBox,
            innerHTML: `${titleCode.value}${iconCode.value}`,
            role: 'img',
          })
  },
})
export { CIcon }
