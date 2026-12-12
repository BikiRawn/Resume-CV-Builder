import { useEffect, useRef } from 'react'

const ALLOWED_TAGS = new Set(['B', 'STRONG', 'I', 'EM', 'U', 'A', 'UL', 'OL', 'LI', 'P', 'DIV', 'BR', 'SPAN', 'FONT'])

export function toExternalUrl(raw: string): string {
  const value = raw.trim()
  if (!value) return ''
  if (/^https?:\/\//i.test(value)) return value
  if (/^mailto:/i.test(value)) return value
  return `https://${value}`
}

export function toSafeRichHtml(html: string): string {
  if (!html) return ''
  if (!html.includes('<')) {
    return html
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/\r?\n/g, '<br />')
  }

  const template = document.createElement('template')
  template.innerHTML = html

  const clean = (node: Node) => {
    Array.from(node.childNodes).forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) return
      if (child.nodeType !== Node.ELEMENT_NODE) {
        child.remove()
        return
      }

      const element = child as HTMLElement
      if (!ALLOWED_TAGS.has(element.tagName)) {
        element.replaceWith(...Array.from(element.childNodes))
        return
      }

      if (element.tagName === 'A') {
        const href = element.getAttribute('href')?.trim() ?? ''
        if (/^(https?:\/\/|mailto:)/i.test(href)) {
          element.setAttribute('href', href)
          element.setAttribute('target', '_blank')
          element.setAttribute('rel', 'noopener noreferrer')
          if (element.hasAttribute('download')) element.setAttribute('download', '')
          element.setAttribute('style', element.style.textDecoration === 'underline'
            ? 'text-decoration: underline'
            : 'text-decoration: none')
        } else {
          element.removeAttribute('href')
        }
        Array.from(element.attributes).forEach((attribute) => {
          if (!['href', 'target', 'rel', 'style', 'download'].includes(attribute.name)) element.removeAttribute(attribute.name)
        })
      } else if (element.tagName === 'FONT') {
        const color = element.getAttribute('color')?.trim() ?? ''
        Array.from(element.attributes).forEach((attribute) => element.removeAttribute(attribute.name))
        if (/^#[0-9a-f]{6}$/i.test(color) || /^#[0-9a-f]{3}$/i.test(color)) {
          element.setAttribute('color', color)
        }
      } else if (element.tagName === 'SPAN') {
        const style = element.style.color
        const fontWeight = element.style.fontWeight
        Array.from(element.attributes).forEach((attribute) => element.removeAttribute(attribute.name))
        if (/^#[0-9a-f]{6}$/i.test(style) || /^#[0-9a-f]{3}$/i.test(style) ||
            /^rgb\(\d{1,3},\s*\d{1,3},\s*\d{1,3}\)$/i.test(style)) {
          element.setAttribute('style', `color: ${style}`)
        } else if (/^(normal|400)$/i.test(fontWeight)) {
          element.setAttribute('style', 'font-weight: normal')
        } else if (/^(bold|700)$/i.test(fontWeight)) {
          element.setAttribute('style', 'font-weight: bold')
        }
      } else {
        Array.from(element.attributes).forEach((attribute) => element.removeAttribute(attribute.name))
      }
      clean(element)
    })
  }

  clean(template.content)
  return template.innerHTML
}

export function RichTextContent({
  value,
  className = '',
  style,
  defaultBold = false,
}: {
  value?: string
  className?: string
  style?: React.CSSProperties
  defaultBold?: boolean
}) {
  let html = toSafeRichHtml(value ?? '')
  if (defaultBold && html) {
    const template = document.createElement('template')
    template.innerHTML = html
    const hasExplicitFormatting = template.content.querySelector('b, strong, i, em, u, a, span, font, ul, ol')
    if (!hasExplicitFormatting) html = `<b>${html}</b>`
  }

  return (
    <span
      className={className}
      style={style}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}

export function RichTextLink({
  value,
  href,
  className = '',
  style,
}: {
  value?: string
  href?: string
  className?: string
  style?: React.CSSProperties
}) {
  const html = toSafeRichHtml(value ?? '')
  if (!html) return null

  const template = document.createElement('template')
  template.innerHTML = html
  if (template.content.querySelector('a')) {
    return <RichTextContent value={html} className={className} style={style} />
  }

  const normalized = href?.trim() ? href : ''
  if (!normalized) return <RichTextContent value={html} className={className} style={style} />

  return (
    <a
      href={toExternalUrl(normalized)}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      style={{ textDecoration: 'none', ...style }}
    >
      <RichTextContent value={html} />
    </a>
  )
}

export function RichTextField({
  value,
  onChange,
  placeholder,
  className = '',
  defaultBold = false,
}: {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  className?: string
  defaultBold?: boolean
}) {
  const editorRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const editor = editorRef.current
    if (!editor || document.activeElement === editor) return

    let nextValue = value || ''
    if (defaultBold && nextValue) {
      const template = document.createElement('template')
      template.innerHTML = toSafeRichHtml(nextValue)
      const hasExplicitFormatting = template.content.querySelector('b, strong, i, em, u, a, span, font, ul, ol')
      if (!hasExplicitFormatting) nextValue = `<b>${template.innerHTML}</b>`
    }

    if (editor.innerHTML !== nextValue) {
      editor.innerHTML = nextValue
      if (nextValue !== (value || '')) onChange(nextValue)
    }
  }, [value, defaultBold, onChange])

  const runCommand = (command: string, commandValue?: string) => {
    editorRef.current?.focus()
    document.execCommand(command, false, commandValue)
    if (editorRef.current) onChange(editorRef.current.innerHTML)
  }

  const toggleUnderline = () => {
    editorRef.current?.focus()
    document.execCommand('styleWithCSS', false, 'false')
    document.execCommand('underline', false)

    const selection = window.getSelection()
    if (selection) {
      const anchor = selection.anchorNode?.parentElement
      const selectedLink = anchor?.closest('a')
      if (selectedLink) selectedLink.style.textDecoration = 'underline'
    }
    if (editorRef.current) onChange(editorRef.current.innerHTML)
  }

  const addLink = () => {
    const selection = window.getSelection()
    if (!selection || selection.isCollapsed) {
      editorRef.current?.focus()
    }
    const url = window.prompt('Enter link URL')
    if (!url) return
    const normalized = /^https?:\/\//i.test(url) ? url : /^mailto:/i.test(url) ? url : `https://${url}`
    runCommand('createLink', normalized)
    window.requestAnimationFrame(() => {
      const editor = editorRef.current
      if (!editor) return
      editor.querySelectorAll('a').forEach((anchor) => {
        anchor.setAttribute('style', 'text-decoration: none')
        anchor.setAttribute('target', '_blank')
        anchor.setAttribute('rel', 'noopener noreferrer')
      })
      onChange(editor.innerHTML)
    })
  }

  const addPdfLink = () => {
    const selection = window.getSelection()
    if (!selection || selection.isCollapsed) {
      window.alert('Select the text you want to turn into a PDF download link.')
      editorRef.current?.focus()
      return
    }

    const url = window.prompt('Enter PDF URL')
    if (!url) return
    const normalized = /^https?:\/\//i.test(url) ? url : `https://${url}`

    editorRef.current?.focus()
    document.execCommand('createLink', false, normalized)
    window.requestAnimationFrame(() => {
      const anchor = window.getSelection()?.anchorNode?.parentElement?.closest('a')
      if (anchor) {
        anchor.setAttribute('download', '')
        anchor.setAttribute('target', '_blank')
        anchor.setAttribute('rel', 'noopener noreferrer')
        anchor.setAttribute('style', 'text-decoration: none')
      }
      if (editorRef.current) onChange(editorRef.current.innerHTML)
    })
  }

  const changeTextColor = (color: string) => {
    runCommand('foreColor', color)
  }

  const toggleBold = () => {
    const editor = editorRef.current
    if (!editor) return
    editor.focus()
    document.execCommand('styleWithCSS', false, 'false')
    document.execCommand('bold', false)
    onChange(editor.innerHTML)
  }

  const removeBold = () => {
    const editor = editorRef.current
    if (!editor) return
    editor.focus()

    const selection = window.getSelection()
    if (!selection || selection.isCollapsed) {
      editor.querySelectorAll('b, strong').forEach((element) => element.replaceWith(...Array.from(element.childNodes)))
      if (editor.textContent?.trim()) {
        const span = document.createElement('span')
        span.style.fontWeight = 'normal'
        span.innerHTML = editor.innerHTML
        editor.replaceChildren(span)
      }
    } else {
      document.execCommand('bold', false)
    }
    onChange(editor.innerHTML)
  }

  const buttonClass = 'h-7 min-w-7 px-1.5 flex items-center justify-center rounded text-xs font-bold text-gray-600 hover:bg-gray-200 dark:text-gray-300 dark:hover:bg-gray-700'

  return (
    <div className={`overflow-hidden rounded-md border border-gray-300 bg-white dark:border-gray-700 dark:bg-gray-800 ${className}`}>
      <div className="flex items-center gap-0.5 border-b border-gray-200 px-1 py-1 dark:border-gray-700">
        <button type="button" className={buttonClass} title="Bold" aria-label="Bold" onMouseDown={(event) => event.preventDefault()} onClick={toggleBold}><b>B</b></button>
        <button type="button" className={buttonClass} title="Unbold" aria-label="Unbold" onMouseDown={(event) => event.preventDefault()} onClick={removeBold}>N</button>
        <button type="button" className={`${buttonClass} italic`} title="Italic" aria-label="Italic" onMouseDown={(event) => event.preventDefault()} onClick={() => runCommand('italic')}><i>I</i></button>
        <button type="button" className={`${buttonClass} underline`} title="Underline" aria-label="Underline" onMouseDown={(event) => event.preventDefault()} onClick={toggleUnderline}><u>U</u></button>
        <button type="button" className={buttonClass} title="Bulleted list" aria-label="Bulleted list" onMouseDown={(event) => event.preventDefault()} onClick={() => runCommand('insertUnorderedList')}>•</button>
        <button type="button" className={buttonClass} title="Numbered list" aria-label="Numbered list" onMouseDown={(event) => event.preventDefault()} onClick={() => runCommand('insertOrderedList')}>1.</button>
        <label className={`${buttonClass} cursor-pointer relative`} title="Text and hyperlink color" aria-label="Text and hyperlink color">
          <span style={{ color: '#2563eb', fontWeight: 700 }}>A</span>
          <input
            type="color"
            defaultValue="#2563eb"
            aria-label="Choose text or hyperlink color"
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
            onChange={(event) => changeTextColor(event.target.value)}
          />
        </label>
        <button type="button" className={buttonClass} title="Add link" aria-label="Add link" onMouseDown={(event) => event.preventDefault()} onClick={addLink}>Link</button>
        <button type="button" className={buttonClass} title="Add PDF download link" aria-label="Add PDF download link" onMouseDown={(event) => event.preventDefault()} onClick={addPdfLink}>PDF</button>
        <button type="button" className={buttonClass} title="Remove link" aria-label="Remove link" onMouseDown={(event) => event.preventDefault()} onClick={() => runCommand('unlink')}>Unlink</button>
      </div>
      <div
        ref={editorRef}
        contentEditable
        suppressContentEditableWarning
        role="textbox"
        aria-multiline="true"
        data-placeholder={placeholder}
        onKeyDown={(event) => {
          if (event.key !== 'Enter') return

          event.preventDefault()
          editorRef.current?.focus()
          document.execCommand('insertLineBreak', false)
          if (editorRef.current) onChange(editorRef.current.innerHTML)
        }}
        onFocus={() => {
          if (defaultBold && editorRef.current && !editorRef.current.textContent?.trim()) {
            document.execCommand('styleWithCSS', false, 'false')
            document.execCommand('bold', false)
          }
        }}
        onInput={(event) => onChange(event.currentTarget.innerHTML)}
        onBlur={(event) => onChange(event.currentTarget.innerHTML)}
        className="min-h-[72px] px-3 py-2 text-sm text-gray-800 outline-none dark:text-gray-100 [&:empty]:before:text-gray-400 [&:empty]:before:content-[attr(data-placeholder)] [&_a]:text-blue-600 [&_a]:no-underline"
      />
    </div>
  )
}
