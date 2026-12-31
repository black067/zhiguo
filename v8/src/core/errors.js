/**
 * 内核统一错误类型。W0：所有面向调用方的失败都抛 CoreError，带稳定 `code`，
 * 便于 UI / 测试按 code 分支（不要靠匹配 message 文本）。
 */
export class CoreError extends Error {
  /**
   * @param {string} code 稳定错误码（E_*）
   * @param {string} message 人类可读说明（中文）
   * @param {Record<string, unknown>} [details] 附加诊断字段（不参与序列化）
   */
  constructor(code, message, details = undefined) {
    super(message);
    this.name = 'CoreError';
    this.code = code;
    if (details !== undefined) this.details = details;
  }
}

/**
 * @param {unknown} err
 * @returns {boolean}
 */
export function isCoreError(err) {
  return err instanceof CoreError || (!!err && typeof err === 'object' && err.name === 'CoreError' && typeof err.code === 'string');
}
