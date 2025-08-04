export default function Footer() {
  const hour = new Date().getHours(),
    openHour = 12,
    closeHour = 22,
    isOpen = hour >= openHour && hour <= closeHour;

  return <footer>We're currently open!</footer>;
}
