import { useState } from 'react';    

function Educational() {
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [schoolName, setSchoolName] = useState("");
    const [degree, setDegree] = useState("");
    const [graduationYear, setGraduationYear] = useState("");
    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const schoolName = formData.get('schoolName');
        const degree = formData.get('degree');
        const graduationYear = formData.get('graduationYear');
        
        setSchoolName(schoolName);
        setDegree(degree);
        setGraduationYear(graduationYear);
        setIsSubmitted(true);
    }

    if (!isSubmitted) {
        return (
            <div>
                <form onSubmit={handleSubmit}>
                    <p>School Name:</p>
                    <input type="text" name="schoolName" id="schoolName" />
                    <p>Degree:</p>
                    <input type="text" name="degree" id="degree" />
                    <p>Graduation Year:</p>
                    <input type="number" name="graduationYear" id="graduationYear" />
                    <button type="submit">Submit</button>
                </form>
            </div>
        )
    }
    return (
        <div>
            <p>{schoolName}</p>
            <p>{degree}</p>
            <p>{graduationYear}</p>
            <button onClick={() => setIsSubmitted(false)}>Edit</button>
        </div>
    );

}        

export default Educational;