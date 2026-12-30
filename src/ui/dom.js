// 极简 DOM 构造器。界面里所有动态文本都经 textContent / 文本节点写入，不使用 innerHTML。

const SVG_NS = 'http://www.w3.org/2000/svg';

function applyProps(el, props) {
  if (!props) return;
  for (const [key, value] of Object.entries(props)) {
    if (value === null || value === undefined || value === false) continue;
    if (key === 'class') el.className = value;
    else if (key === 'text') el.textContent = String(value);
    else if (key === 'on') {
      if (value && typeof value === 'object') {
        for (const [eventName, handler] of Object.entries(value)) {
          if (typeof handler === 'function') el.addEventListener(eventName, handler);
        }
      }
    } else if (key === 'dataset') Object.assign(el.dataset, value);
    else if (key === 'style') {
      for (const [prop, val] of Object.entries(value || {})) {
        if (val !== null && val !== undefined) el.style.setProperty(prop, String(val));
      }
    } else if (key === 'fkey') el.setAttribute('data-fkey', String(value));
    else if (key === 'value') el.value = value === null || value === undefined ? '' : String(value);
    else if (key === 'checked' || key === 'disabled' || key === 'selected' || key === 'readOnly'
      || key === 'required' || key === 'hidden' || key === 'multiple') el[key] = Boolean(value);
    else if (key === 'htmlFor') el.htmlFor = String(value);
    else if (value === true) el.setAttribute(key, '');
    else el.setAttribute(key, String(value));
  }
}

function appendChildren(el, children) {
  for (const child of children) {
    if (child === null || child === undefined || child === false || child === '') continue;
    if (Array.isArray(child)) appendChildren(el, child);
    else if (child instanceof Node) el.appendChild(child);
    else el.appendChild(document.createTextNode(String(child)));
  }
}

/** 创建 HTML 元素。props 里的 on 传对象：{ click: handler }；fkey 对应 data-fkey（用于重渲染后恢复焦点）。 */
export function h(tag, props = null, ...children) {
  const el = document.createElement(tag);
  applyProps(el, props);
  appendChildren(el, children);
  return el;
}

/** 创建 SVG 元素。 */
export function s(tag, attrs = null, ...children) {
  const el = document.createElementNS(SVG_NS, tag);
  if (attrs) {
    for (const [key, value] of Object.entries(attrs)) {
      if (value === null || value === undefined || value === false) continue;
      if (key === 'on') {
        for (const [eventName, handler] of Object.entries(value)) {
          if (typeof handler === 'function') el.addEventListener(eventName, handler);
        }
      } else if (key === 'text') el.textContent = String(value);
      else if (value === true) el.setAttribute(key, '');
      else el.setAttribute(key, String(value));
    }
  }
  appendChildren(el, children);
  return el;
}
