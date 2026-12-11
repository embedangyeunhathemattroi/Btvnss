import {useEffect, useState} from 'react';

const WEEKDAYS = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];

function formatDate(isoDate) {
  const [year, month, day] = isoDate.split('-').map(Number);
  return `${WEEKDAYS[new Date(year, month - 1, day).getDay()]}, ${String(day).padStart(2, '0')}/${String(month).padStart(2, '0')}`;
}

export default function RoomSchedule() {
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [roomId, setRoomId] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([
      fetch('/api/rooms').then((r) => { if (!r.ok) throw new Error('Không tải được danh sách phòng'); return r.json(); }),
      fetch('/api/bookings').then((r) => { if (!r.ok) throw new Error('Không tải được lịch'); return r.json(); }),
    ]).then(([roomData, bookingData]) => {
      setRooms(roomData);
      setRoomId(roomData.length ? String(roomData[0].id) : '');
      setBookings(bookingData);
    }).catch((err) => setError(err.message)).finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="status-text">Đang tải lịch theo phòng...</p>;
  if (error) return <p className="error-text">{error}</p>;
  if (!rooms.length) return <p className="empty-state">Chưa có phòng họp nào.</p>;

  const visible = bookings
    .filter((booking) => String(booking.roomId) === roomId && !booking.cancelledAt)
    .sort((a, b) => a.date.localeCompare(b.date) || a.startTime.localeCompare(b.startTime));

  return (
    <section className="room-schedule" aria-label="Lịch theo phòng">
      <label>Chọn phòng
        <select value={roomId} onChange={(event) => setRoomId(event.target.value)}>
          {rooms.map((room) => <option key={room.id} value={room.id}>{room.name}</option>)}
        </select>
      </label>
      {visible.length === 0 ? <div className="empty-state">Phòng này chưa có lịch đặt.</div> : (
        <div className="booking-list">
          {visible.map((booking) => (
            <article key={booking.id} className="booking-card">
              <h2 className="booking-title">{booking.title}</h2>
              <p className="booking-room">Người đặt: {booking.owner}</p>
              <p className="booking-time">{formatDate(booking.date)} · {booking.startTime}–{booking.endTime}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
