import React, { useState } from 'react';
import type { Channel } from '../../features/channels/types';
import './ChannelCard.css';

interface ChannelCardProps {
  channel: Channel;
  onSettings: (channel: Channel) => void;
  onDeleteSession: (id: string) => void;
}

const ChannelCard: React.FC<ChannelCardProps> = ({
                                                   channel,
                                                   onSettings,
                                                   onDeleteSession
                                                 }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const getStatusText = (status: Channel['status']) => {
    switch (status) {
      case 'authorized':
        return 'Авторизован';
      case 'awaiting_auth':
        return 'Авторизуйтесь';
      case 'error':
        return 'Ошибка';
      default:
        return status;
    }
  };

  const getStatusClass = (status: Channel['status']) => {
    switch (status) {
      case 'authorized':
        return 'status-authorized';
      case 'awaiting_auth':
        return 'status-awaiting';
      case 'error':
        return 'status-error';
      default:
        return '';
    }
  };

  return (
    <tr className="channel-row">
      <td className="channel-name">{channel.name}</td>
      <td className="channel-stage">{channel.stage}</td>
      <td className="channel-account">
        <div>ID:</div>
        <div>Профиль</div>
        <div>{channel.profileId}</div>
      </td>
      <td className={`channel-status ${getStatusClass(channel.status)}`}>
        {getStatusText(channel.status)}
      </td>
      <td className="channel-actions">
        <div className="actions-wrapper">
          <button
            className="btn-menu"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Открыть меню"
          >
            ⋮
          </button>
          {menuOpen && (
            <div className="actions-menu">
              <button onClick={() => {
                onSettings(channel);
                setMenuOpen(false);
              }}>
                Настройки
              </button>
              {channel.status === 'authorized' && (
                <button
                  className="btn-delete-session"
                  onClick={() => {
                    onDeleteSession(channel.id);
                    setMenuOpen(false);
                  }}
                >
                  Удалить сессию
                </button>
              )}
            </div>
          )}
        </div>
      </td>
    </tr>
  );
};

export default ChannelCard;
