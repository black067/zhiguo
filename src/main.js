// 《执国》界面入口：创建应用，绑定全局键盘（Esc 关闭弹层、Tab 在弹层内循环焦点），然后启动。
// 有存档则由 readSave 直接载入对局；没有存档则显示标题屏。

import { createApp } from './ui/store.js';

const root = document.getElementById('app');

if (root) {
  const app = createApp(root);

  document.addEventListener('keydown', (event) => {
    if (!app.modal) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      app.closeModal();
    } else if (event.key === 'Tab') {
      app.trapFocus(event);
    }
  });

  app.start();
}
