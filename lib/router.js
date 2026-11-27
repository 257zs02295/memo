'use strict';
const memosHandler = require('./memos-handler');
const util = require('./handler-util');

function route(req, res) {
  // 本番環境で HTTP（暗号化なし）のアクセスが来たら受け付けない
  if (process.env.NODE_ENV === 'production' && req.headers['x-forwarded-proto'] === 'http') {
    util.handleNotFound(req, res);
    return;
  }
  switch (req.url) {
    case '/':
      memosHandler.handleRedirectMemos(req, res);
      break;
    case '/memos':
      memosHandler.handle(req, res);
      break;
    case '/memos/delete':
      memosHandler.handleDelete(req, res);
      break;
    case '/logout':
      util.handleLogout(req, res);
      break;
    case '/changeTheme':
      util.handleChangeTheme(req, res);
      break;
    case '/favicon.ico':
      util.handleFavicon(req, res);
      break;
    case '/style.css':
      util.handleStyleCssFile(req, res);
      break;
    case '/memo.js':
      util.handleMemoJsFile(req, res);
      break;
    default:
      util.handleNotFound(req, res);
      break;
  }
}

module.exports = {
  route
};
