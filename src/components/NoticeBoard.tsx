import { FormEvent, useState } from 'react';

type NoticeBoardProps = {
  onAddNotice: (notice: string) => void;
  onDeleteNotices: (indexes: number[]) => void;
  notices: string[];
};

function NoticeBoard({ onAddNotice, onDeleteNotices, notices }: NoticeBoardProps) {
  const [noticeText, setNoticeText] = useState('');
  const [selectedIndexes, setSelectedIndexes] = useState<number[]>([]);

  // 공지 추가 버튼 처리
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!noticeText.trim()) {
      return;
    }

    onAddNotice(noticeText.trim());
    setNoticeText('');
  };

  const toggleSelect = (index: number) => {
    setSelectedIndexes((prev) =>
      prev.includes(index) ? prev.filter((value) => value !== index) : [...prev, index]
    );
  };

  const handleDelete = () => {
    if (selectedIndexes.length === 0) {
      return;
    }
    onDeleteNotices(selectedIndexes);
    setSelectedIndexes([]);
  };

  return (
    <div className="notice-board">
      <form className="notice-form" onSubmit={handleSubmit}>
        <label className="form-label">
          공지 입력
          <textarea
            value={noticeText}
            onChange={(event) => setNoticeText(event.target.value)}
            placeholder="내용을 입력하세요"
            rows={3}
            required
          />
        </label>
        <button type="submit">글 추가</button>
      </form>

      <div className="notice-list">
        <div className="notice-list-header">
          <h2>공지사항</h2>
          {notices.length > 0 && (
            <button type="button" className="delete-button" onClick={handleDelete}>
              삭제
            </button>
          )}
        </div>

        {notices.length === 0 ? (
          <p className="empty-text">등록된 글이 없습니다.</p>
        ) : (
          <ul>
            {notices.map((notice, index) => (
              <li key={index} className="notice-item">
                <label className="notice-checkbox-label">
                  <input
                    type="checkbox"
                    checked={selectedIndexes.includes(index)}
                    onChange={() => toggleSelect(index)}
                  />
                  <span>{notice}</span>
                </label>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default NoticeBoard;
