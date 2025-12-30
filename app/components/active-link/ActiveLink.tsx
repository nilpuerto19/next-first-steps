'use client';
import Link from "next/link";
import styles from './ActiveLink.module.css';
import { usePathname } from "next/navigation";

interface ActiveLinkProps {
  href: string;
  text: string;
}

const ActiveLink = ({ href, text }: ActiveLinkProps) => {

  const pathname = usePathname();
  return (
    <Link 
    className={styles.link}
    href={href}>
        {text}
    </Link>
 
  )
}

export default ActiveLink;