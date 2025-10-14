export const getAvatarUrl = (avatar?: string): string => {
    if (!avatar) return '/default-avatar.png';
  
    // Agar avatar allaqachon to‘liq URL bo‘lsa
    if (/^https?:\/\//.test(avatar)) return avatar;
  
    // Windows-style `\` ni `/` ga almashtiramiz
    const normalizedPath = avatar.replaceAll('\\', '/');
  
    // To‘liq URL shakllantiramiz
    return `http://localhost:3000/${normalizedPath.startsWith('/') ? normalizedPath.slice(1) : normalizedPath}`;
  };
  