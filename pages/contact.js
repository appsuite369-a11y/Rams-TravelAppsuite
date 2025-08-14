import Layout from '../components/Layout';

export default function Contact() {
  return (
    <Layout>
      <h1>Contact Us</h1>
      <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
        <label>
          Name:
          <input type="text" name="name" required />
        </label>

        <label>
          Email:
          <input type="email" name="email" required />
        </label>

        <label>
          Message:
          <textarea name="message" rows="5" required></textarea>
        </label>

        <button type="submit">Send</button>
      </form>
    </Layout>
  );
}
