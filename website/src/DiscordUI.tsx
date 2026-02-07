import { FC, ReactNode } from 'react';
import styles from './DiscordUI.module.css';

interface DiscordUIProps {
  children: ReactNode;
}

export const DiscordUI: FC<DiscordUIProps> = ({ children }) => {
  return (
    <div className={styles.container}>
      <div className={styles.serverList}>
        <div className={styles.serverIcon}>
          <svg width="28" height="20" viewBox="0 0 28 20" fill="white">
            <path d="M23.0212 1.67671C21.3107 0.883335 19.4805 0.310948 17.5584 0C17.3201 0.427813 17.0545 0.984033 16.8661 1.43343C14.8143 1.12648 12.7765 1.12648 10.7481 1.43343C10.5596 0.984033 10.2831 0.427813 10.0449 0C8.1189 0.310948 6.2886 0.883335 4.5781 1.67671C1.04944 6.94648 -0.0163351 12.0838 0.457805 17.1528C2.80211 18.8778 5.06883 19.9248 7.29541 20C7.8488 19.2482 8.3375 18.435 8.75131 17.5755C7.94271 17.269 7.16911 16.8838 6.4363 16.421C6.6322 16.2764 6.82251 16.1213 7.0069 15.9567C11.396 18.0029 16.1557 18.0029 20.4931 15.9567C20.6775 16.1213 20.8678 16.2764 21.0637 16.421C20.3309 16.8838 19.5573 17.269 18.7487 17.5755C19.1625 18.435 19.6512 19.2482 20.2046 20C22.4312 19.9248 24.6979 18.8778 27.0422 17.1528C27.603 11.2335 26.0694 6.13636 23.0212 1.67671ZM9.0062 13.6828C7.6685 13.6828 6.5683 12.4576 6.5683 10.9567C6.5683 9.45571 7.6433 8.23048 9.0062 8.23048C10.384 8.23048 11.4741 9.45571 11.459 10.9567C11.459 12.4576 10.384 13.6828 9.0062 13.6828ZM18.4938 13.6828C17.1561 13.6828 16.0559 12.4576 16.0559 10.9567C16.0559 9.45571 17.1309 8.23048 18.4938 8.23048C19.8716 8.23048 20.9617 9.45571 20.9466 10.9567C20.9466 12.4576 19.8716 13.6828 18.4938 13.6828Z"/>
          </svg>
        </div>
        <div style={{width: '32px', height: '2px', background: '#35363c', borderRadius: '1px', margin: '4px 0'}}></div>
        <div className={styles.serverIcon}>
          <span style={{fontSize: '18px', fontWeight: '500'}}>B</span>
        </div>
      </div>
      <div className={styles.sidebar}>
        <div className={styles.sidebarHeader}>discord.builders</div>
        <div className={styles.channelList}>
          <div className={styles.channel + ' ' + styles.channelActive}>
            <span style={{color: '#80848e'}}>#</span> welcome
          </div>
          <div className={styles.channel}>
            <span style={{color: '#80848e'}}>#</span> announcements
          </div>
          <div className={styles.channel}>
            <span style={{color: '#80848e'}}>#</span> general
          </div>
        </div>
      </div>
      <div className={styles.main}>
        <div className={styles.header}>
           <span style={{color: '#80848e', fontSize: '20px'}}>#</span>
           <span>welcome</span>
        </div>
        <div className={styles.messages}>
          <div className={styles.message}>
            <div className={styles.avatar}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                <path d="M19.728 3.96a.13.13 0 0 0-.123-.058 19.103 19.103 0 0 0-3.32.748.13.13 0 0 1-.117-.035 13.753 13.753 0 0 0-3.373-.834.126.126 0 0 0-.126.063 9.496 9.496 0 0 0-.419.855.12.12 0 0 1-.115.064 17.653 17.653 0 0 0-4.57 0 .12.12 0 0 1-.115-.064 9.231 9.231 0 0 0-.419-.855.128.128 0 0 0-.126-.063 13.933 13.933 0 0 0-3.373.834.13.13 0 0 1-.117.035 19.098 19.098 0 0 0-3.32-.748.129.129 0 0 0-.124.058C.138 6.416-1.147 11.456.822 16.192a.15.15 0 0 0 .066.092 19.412 19.412 0 0 0 5.845 2.947.131.131 0 0 0 .141-.046c.45-.615.843-1.267 1.173-1.95a.13.13 0 0 0-.071-.18 12.651 12.651 0 0 1-2.69-1.284.132.132 0 0 1-.013-.215c.184-.139.367-.285.541-.437a.13.13 0 0 1 .137-.018 13.845 13.845 0 0 0 12.074 0 .13.13 0 0 1 .137.018c.174.152.357.298.541.437a.132.132 0 0 1-.013.215 12.59 12.59 0 0 1-2.69 1.284.13.13 0 0 0-.071.18c.33.683.723 1.335 1.173 1.95a.131.131 0 0 0 .141.046 19.33 19.33 0 0 0 5.846-2.947.15.15 0 0 0 .066-.092c2.271-5.132.966-10.15-.124-12.232zM8.02 12.273c-1.146 0-2.083-1.054-2.083-2.352 0-1.298.917-2.352 2.083-2.352 1.175 0 2.103 1.054 2.083 2.352 0 1.298-.908 2.352-2.083 2.352zm7.96 0c-1.147 0-2.083-1.054-2.083-2.352 0-1.298.917-2.352 2.083-2.352 1.175 0 2.103 1.054 2.083 2.352 0 1.298-.908 2.352-2.083 2.352z"/>
              </svg>
            </div>
            <div className={styles.messageContent}>
              <div className={styles.messageHeader}>
                <span className={styles.username}>Builders Bot</span>
                <span className={styles.botTag}>Bot</span>
                <span className={styles.timestamp}>Today at 12:00 PM</span>
              </div>
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
