// Bài C2 - tự kiểm.  Chạy trong thư mục C2:  node kiem_tra.js
// Kiểm tệp khác:  node kiem_tra.js duong/dan/yeu_cau.md
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
let K, M;
try {
  K = require(path.join(__dirname, '..', 'cong_cu', 'kiem.js'));
  M = require(path.join(__dirname, '..', 'cong_cu', 'du_an_mau.js'));
} catch (e) {
  console.log('Không thấy thư mục cong_cu. Giữ nguyên thư mục cong_cu nằm cạnh thư mục bài tập.'); process.exit(2);
}

const tep = K.tepBaiLam(__dirname, path.join('starter', 'yeu_cau.md'));
const k = K.taoBaiKiem('C2', 'Viết lại yêu cầu theo khung bốn phần - kiểm ' + path.basename(tep));
const nguon = K.docTep(tep);
const { muc, thuTu } = K.tachMuc(nguon);
const PHAN = ['Mục tiêu', 'Bối cảnh', 'Ràng buộc', 'Tiêu chí hoàn thành'];
const noi = ten => (muc[ten] || '').trim();
const thuong = s => s.toLowerCase();

const duPhan = PHAN.every((p, i) => thuTu.filter(t => PHAN.includes(t))[i] === p) && PHAN.every(p => noi(p).length > 0);
k.muc('Đủ bốn mục ## Mục tiêu, ## Bối cảnh, ## Ràng buộc, ## Tiêu chí hoàn thành, đúng thứ tự, mục nào cũng có nội dung', duPhan,
  'Mục đang có: ' + (thuTu.join(', ') || '(không có)') + '. Mục trống: ' + (PHAN.filter(p => !noi(p)).join(', ') || 'không'));
// \b của JavaScript không nhận chữ có dấu, nên tách theo khoảng trắng và dấu câu.
const coTu = (s, tu) => thuong(s).split(/[\s,.;:()"'`]+/).includes(tu);
k.muc('Mục tiêu có vế "để ..." (nói làm để làm gì)', coTu(noi('Mục tiêu'), 'để'), 'Mục tiêu chưa có lý do.');
const bonPhan = PHAN.map(noi).join('\n');
k.muc('Yêu cầu nói rõ cách tính (đã xong chia tổng số việc, làm tròn thế nào)',
  /làm tròn/i.test(bonPhan) && /(chia|tổng số việc)/i.test(bonPhan), 'Chưa thấy cách tính tỷ lệ và cách làm tròn.');
k.muc('Bối cảnh nói thứ ngoài code phụ thuộc vào báo cáo (bảng tính của chị Linh)', /bảng tính/i.test(noi('Bối cảnh')),
  'Agent không thấy bảng tính nếu bối cảnh không nói.');
k.muc('Bối cảnh hoặc Ràng buộc gọi tên tệp tạo báo cáo src/report.js', /src\/report\.js/.test(noi('Bối cảnh') + noi('Ràng buộc')), '');
const tepThat = Object.keys(M.TODO_APP).concat(['test/', 'src/']).filter(t => noi('Ràng buộc').includes(t));
k.muc('Ràng buộc gọi tên tệp có thật và nói rõ không được đổi gì ("Chỉ sửa ...", "Không sửa ...")',
  tepThat.length > 0 && /(chỉ sửa|không sửa)/i.test(noi('Ràng buộc')), 'Ràng buộc cần tên tệp, dòng hoặc thư mục cụ thể.');
k.muc('Ràng buộc có ý không sửa test cũ', /test/i.test(noi('Ràng buộc')) && /không sửa/i.test(noi('Ràng buộc')), '');
const CHUNG_CHUNG = ['cẩn thận', 'linh tinh', 'cho đẹp', 'đúng ý', 'hợp lý', 'tối ưu', 'dễ nhìn'];
const conLai = CHUNG_CHUNG.filter(c => thuong(nguon).includes(c));
k.muc('Không còn câu dặn chung chung (cẩn thận, linh tinh, cho đẹp, đúng ý...)', conLai.length === 0, 'Còn: ' + conLai.join(', '));

// Tiêu chí: mỗi dòng gạch đầu dòng có một lệnh trong cặp dấu ` và kết quả mong đợi.
const dongTC = noi('Tiêu chí hoàn thành').split('\n').filter(d => /^\s*-\s/.test(d));
const lenhCua = d => (d.match(/`([^`]+)`/g) || []).map(x => x.slice(1, -1).trim()).filter(x => /^(node|npm|git)\s/.test(x));
const dat = dongTC.filter(d => {
  const l = lenhCua(d);
  if (!l.length) return false;
  const conLaiChu = d.replace('`' + l[0] + '`', '').replace(/[-:`,.]/g, ' ').trim().split(/\s+/).filter(Boolean);
  return conLaiChu.length >= 3;
});
k.muc('Tiêu chí có ít nhất 3 dòng, mỗi dòng là lệnh trong cặp dấu ` kèm kết quả mong đợi', dongTC.length >= 3 && dat.length === dongTC.length,
  `${dongTC.length} dòng tiêu chí, ${dat.length} dòng có lệnh và kết quả mong đợi.`);
const tc = noi('Tiêu chí hoàn thành');
const coDong = (re, mong) => dongTC.some(d => lenhCua(d).some(l => re.test(l)) && mong.test(d));
k.muc('Có tiêu chí npm test kèm số test lỗi bằng 0 (fail 0)', coDong(/^npm test/, /fail\s*0/i), '');
k.muc('Có tiêu chí chạy báo cáo chung node src/app.js 2026-12-11 kèm dòng mới "Tỷ lệ xong: 14%"',
  coDong(/^node src\/app\.js 2026-12-11$/, /Tỷ lệ xong: 14%/), 'Ghi đúng dòng mong đợi với dữ liệu hiện có (1 việc xong trên 7).');
k.muc('Có tiêu chí bằng git cho thấy tệp test không đổi', coDong(/^git (status|diff)/, /test/), 'Ví dụ: git status --short test/ không in gì.');

// Chạy thử từng lệnh trên bản sao todo-app (repo có commit gốc): lệnh phải chạy được (mã thoát 0).
const tam = fs.mkdtempSync(path.join(os.tmpdir(), 'aidd-s03-c2-'));
M.taoRepo(path.join(tam, 'todo-app'), [M.COMMIT_GOC], {}, { ghiDe: true, inRa: false });
const cacLenh = [...new Set(dongTC.flatMap(lenhCua))];
const hong = cacLenh.filter(l => K.chay(l, path.join(tam, 'todo-app')).ma !== 0);
k.muc('Mọi lệnh trong tiêu chí chạy được trên todo-app (gõ đúng tên tệp, đúng lệnh)', cacLenh.length > 0 && hong.length === 0,
  cacLenh.length ? 'Lệnh không chạy được: ' + hong.join(' ; ') : 'Không có lệnh nào.');
K.xoa(tam);
k.ketLuan();
