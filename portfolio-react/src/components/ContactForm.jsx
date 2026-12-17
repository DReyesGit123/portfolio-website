import { useState } from "react";

function ContactForm() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");

    async function handleSubmit(event) {

        event.preventDefault();

        const response = await fetch(
            "http://localhost:3000/api/contact",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    name,
                    email,
                    message
                })
            }
        );

        const data = await response.json();

        alert(data.message);

        setName("");
        setEmail("");
        setMessage("");
    }

    return (
        <section id="contact">

            <h2>Contact Me</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    placeholder="Name"
                    value={name}
                    onChange={(e) =>
                        setName(e.target.value)
                    }
                    required
                />

                <br />

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) =>
                        setEmail(e.target.value)
                    }
                    required
                />

                <br />

                <textarea
                    placeholder="Message"
                    value={message}
                    onChange={(e) =>
                        setMessage(e.target.value)
                    }
                    required
                />

                <br />

                <button type="submit">
                    Send Message
                </button>

            </form>

        </section>
    );
}
export default ContactForm;