import React, { useState } from 'react';
import { useAppSelector, useAppDispatch } from '../../app/hooks';
import { deleteSession } from '../../features/channels/channelsSlice';
import ChannelCard from '../ChannelCard/ChannelCard';
import Modal from '../Modal/Modal';
import QRCodeDisplay from '../QRCodeDisplay/QRCodeDisplay';
import type { Channel } from '../../features/channels/types';
import './ChannelList.css';

const ChannelList: React.FC = () => {
  const dispatch = useAppDispatch();
  const channels = useAppSelector((state) => state.channels.channels);
  const [searchQuery, setSearchQuery] = useState('');
  const [isQRModalOpen, setIsQRModalOpen] = useState(false);
  const [selectedChannel, setSelectedChannel] = useState<Channel | null>(null);

  // Генерация случайного QR-кода (в реальном приложении будет API)
  const generateQRCode = (channelId: string) => {
    return `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=tg://login?token=${channelId}_${Date.now()}`;
  };

  const handleAddChannel = () => {
    const newChannelId = (Math.floor(Math.random() * 900) + 100).toString();
    setSelectedChannel({
      id: newChannelId,
      name: `Канал ${newChannelId}`,
      stage: 'Воронка\nНеразобранное',
      profileId: '',
      status: 'awaiting_auth',
      qrCode: generateQRCode(newChannelId),
      addedAt: new Date().toISOString(),
    });
    setIsQRModalOpen(true);
  };

  const handleSettings = (channel: Channel) => {
    alert(`Настройки для канала ${channel.name}`);
  };

  const handleDeleteSession = (id: string) => {
    const confirmed = window.confirm('Вы уверены, что хотите удалить сессию?');
    if (confirmed) {
      dispatch(deleteSession(id));
    }
  };

  const filteredChannels = channels.filter((channel) => {
    const query = searchQuery.toLowerCase();
    return (
      channel.name.toLowerCase().includes(query) ||
      channel.id.toLowerCase().includes(query) ||
      channel.profileId.toLowerCase().includes(query)
    );
  });

  return (
    <div className="channel-list-container">
      <header className="list-header">
        <h1>Управление Telegram каналами</h1>

        <div className="header-controls">
          <input
            type="text"
            className="search-input"
            placeholder="Поиск по названию, телефону, ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button className="btn-add-channel" onClick={handleAddChannel}>
            + Добавить канал
          </button>
        </div>
      </header>

      <div className="table-wrapper">
        <table className="channels-table">
          <thead>
          <tr>
            <th>Название</th>
            <th>Воронка и этап</th>
            <th>Данные аккаунта</th>
            <th>Статус</th>
            <th>Действие</th>
          </tr>
          </thead>
          <tbody>
          {filteredChannels.length === 0 ? (
            <tr>
              <td colSpan={5} className="empty-message">
                {searchQuery ? 'Ничего не найдено' : 'Нет добавленных каналов'}
              </td>
            </tr>
          ) : (
            filteredChannels.map((channel) => (
              <ChannelCard
                key={channel.id}
                channel={channel}
                onSettings={handleSettings}
                onDeleteSession={handleDeleteSession}
              />
            ))
          )}
          </tbody>
        </table>
      </div>

      <Modal
        isOpen={isQRModalOpen}
        onClose={() => setIsQRModalOpen(false)}
        title="Добавить новый канал"
      >
        {selectedChannel && selectedChannel.qrCode && (
          <QRCodeDisplay
            channelId={selectedChannel.id}
            qrCodeUrl={selectedChannel.qrCode}
          />
        )}
      </Modal>
    </div>
  );
};

export default ChannelList;
