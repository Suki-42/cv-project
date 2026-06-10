import { useState } from "react";

function General() {

    const [isSubmitted, setIsSubmitted] = useState(false);
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const fullName = formData.get('name');
        const email = formData.get('email');
        const phone = formData.get('phonenumber');
        
        setFullName(fullName);
        setEmail(email);
        setPhone(phone);
        setIsSubmitted(true);
    };

    if (!isSubmitted) {
        return (
            <div>
                <form onSubmit={handleSubmit}>
                    <p>Full Name:</p>
                    <input type="text" name="name" id="name" />
                    <p>Email:</p>
                    <input type="email" name="email" id="email" />
                    <p>Phone Number:</p>
                    <input type="tel" name="phonenumber" id="phone" />
                    <button type="submit">Submit</button>
                </form>
            </div>
        );
    }

    return (
        <div>
            <p>{fullName}</p>
            <p>{email}</p>
            <p>{phone}</p>
            <button onClick={() => setIsSubmitted(false)}>Edit</button>
        </div>
    );
}


export default General;