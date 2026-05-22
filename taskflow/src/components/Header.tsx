import styles from './Header.module.css';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../store';
import { logout } from '../features/auth/authSlice';

interface HeaderProps {
  title: string;
  onMenuClick: () => void;
}

export default function Header({ title, onMenuClick }: HeaderProps) {

  const dispatch = useDispatch();

  const user = useSelector((state: RootState) => state.auth.user);

  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <button className={styles.menuBtn} onClick={onMenuClick}>☰</button>
        <h1 className={styles.logo}>{title}</h1>
      </div>

      <div className={styles.right}>

        {user && (
          <span className={styles.userName}>
            {user.name}
          </span>
        )}

        {user && (
          <button
            className={styles.logoutBtn}
            onClick={() => dispatch(logout())}
          >
            Déconnexion
          </button>
        )}

        <span className={styles.avatar}>
          {user ? user.name.charAt(0).toUpperCase() : 'JD'}
        </span>

      </div>
    </header>
  );
}