import {useEffect, useState} from 'react';

export default function Rooms({onBookRoom}) {
  const [rooms, setRooms] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/rooms')
      .then((response) => {
        if (!response.ok) throw new Error('Không tải được danh sách phòng');
        return response.json();
      })
      .then(setRooms)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="status-text">Đang tải danh sách phòng...</p>;
  if (error) return <p className="error-text">{error}</p>;
  if (!rooms.length) return <p className="empty-state">Chưa có phòng họp nào.</p>;

  return (
    <section aria-label="Danh sách phòng họp">
      <div className="room-grid">
        {rooms.map((room) => (
          <article key={room.id} className="room-card">
            <div className="room-card-info">
              <h2 className="room-name">{room.name}</h2>
              <p className="room-capacity">Sức chứa: {room.capacity} người</p>
            </div>
            <button type="button" className="btn-primary room-book-btn" onClick={() => onBookRoom(room.id)}>
              Đặt phòng này
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
