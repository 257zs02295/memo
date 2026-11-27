'use strict';
// メモの入力欄で、エンターキー と Ctrlキー(Macの場合はCommandキー)を押していたら保存
const formElement = document.forms['memo-form'];
const textareaElement = formElement.elements['content'];
textareaElement.addEventListener('keydown', (event) => {
  // 送信キーを押したら
  if (isPressedSubmitKey(event)) {
    // キーボード入力をキャンセルして送信
    event.preventDefault();
    formElement.submit();
  }
});

// 送信キーを押しているか判定
function isPressedSubmitKey(event) {
  if (event.key !== 'Enter') {
    return false;
  }
  if (event.ctrlKey) {
    return true;
  }
  // MacのCommandキーはmetaKeyという名前
  if (event.metaKey) {
    return true;
  }
  return false;
}

// 削除する前に確認する
const deleteFormElements = document.querySelectorAll('form[name="delete-form"]');
deleteFormElements.forEach((deleteFormElement) => {
  deleteFormElement.addEventListener('submit', (event) => {
    if (!window.confirm('このメモを削除しますか？')) {
      event.preventDefault();
    }
  });
});

// ツールチップの有効化
const tooltipTriggerElements = document.querySelectorAll('[data-bs-toggle="tooltip"]');
tooltipTriggerElements.forEach((tooltipTriggerElement) => {
  new bootstrap.Tooltip(tooltipTriggerElement);
});
