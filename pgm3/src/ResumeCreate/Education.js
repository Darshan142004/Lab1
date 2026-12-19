import React from 'react';

class Row extends React.Component {
    render() {
        return (
            <tr>
                <td>{this.props.id}</td>
                <td>{this.props.name}</td>
                <td>{this.props.place}</td>
                <td>{this.props.education}</td>
                <td>{this.props.grade}</td>
            </tr>
        );
    }
}

class Table extends React.Component {
    render() {
        const educationDetails = this.props.data.map(educ => (
            <Row
                key={educ.id}
                id={educ.id}
                name={educ.name}
                place={educ.place}
                education={educ.education}
                grade={educ.grade}
            />
        ));

        return (
            <table>
                <thead>
                    <tr>
                        <th>id</th>
                        <th>name</th>
                        <th>place</th>
                        <th>education</th>
                        <th>grade</th>
                    </tr>
                </thead>

                <tbody>
                    {educationDetails}
                </tbody>
            </table>
        );
    }
}

class Education extends React.Component {
    render() {
        const education = [
            {
                id: 1,
                name: "RV College of Engineering",
                place: "Bengaluru",
                education: "MCA - 3rd Semester",
                grade: "9 CGPA"
            }
        ];

        return (
            <section>
                <Table data={education} />
            </section>
        );
    }
}

export default Education;