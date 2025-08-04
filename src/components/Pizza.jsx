import img from '../assets/images/focaccia.jpg';
export default function Pizza() {
  return (
    <>
      <h2>Pizza</h2>
      <img src={img} alt="Pizza" height={100} width={100} />
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. A blanditiis
        minus ducimus unde cum! Repudiandae consequatur, laborum, magnam natus
        voluptas enim quia explicabo ducimus eveniet debitis quae, mollitia
        laudantium eius.
      </p>
    </>
  );
}
