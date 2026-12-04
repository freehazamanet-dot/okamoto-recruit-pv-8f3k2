// 仮組み用：募集要項のタブ切り替えのみ（本番はテーマのJSに合わせて実装）
document.querySelectorAll('[data-tabs]').forEach(function (wrap) {
  var buttons = wrap.querySelectorAll('[role="tab"]');
  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      buttons.forEach(function (b) {
        var selected = b === btn;
        b.setAttribute('aria-selected', selected ? 'true' : 'false');
        document.getElementById(b.getAttribute('aria-controls')).hidden = !selected;
      });
    });
  });
});
