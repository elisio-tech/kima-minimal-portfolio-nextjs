export const getFormattedTime = () => {
  const now = new Date();
  return now.toLocaleTimeString('pt-BR', {
    hour12: false,
    hour: '2-digit',
    minute: '2-digit'
  });
};