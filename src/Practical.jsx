import {useState} from 'react';

function Practical() {
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [companyName, setCompanyName] = useState("");
    const [position, setPosition] = useState("");
    const [duration, setDuration] = useState("");
    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const companyName = formData.get('companyName');
        const position = formData.get('position');
        const duration = formData.get('duration');
        
        setCompanyName(companyName);
        setPosition(position);
        setDuration(duration);
        setIsSubmitted(true);
    }

    if (!isSubmitted) {
        return (
            <div>
                <form onSubmit={handleSubmit}>
                    <p>Company Name:</p>
                    <input type="text" name="companyName" id="companyName" />
                    <p>Position:</p>
                    <input type="text" name="position" id="position" />
                    <p>Duration in Years:</p>
                    <input type="number" name="duration" id="duration" />
                    <button type="submit">Submit</button>
                </form>
            </div>
        )
    }
    return (
        <div>
            <p>{companyName}</p>
            <p>{position}</p>
            <p>{duration}</p>
            <button onClick={() => setIsSubmitted(false)}>Edit</button>
        </div>
    );

}

export default Practical;