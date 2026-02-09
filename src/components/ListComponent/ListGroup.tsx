import { useState } from 'react';

// ✅ import the component child function
import ListGroupHtml from './ListGroup.html';


function ListGroup() {
    const [selectedCity, setSelectedCity]: any = useState<string | null>('NY');
    const cities = [
        { name: 'New York', code: 'NY' },
        { name: 'Rome', code: 'RM' },
        { name: 'London', code: 'LDN' },
        { name: 'Istanbul', code: 'IST' },
        { name: 'Paris', code: 'PRS' }
    ];
    return <ListGroupHtml selectedCity={selectedCity} setSelectedCity={setSelectedCity} cities={cities} />
}


export default ListGroup;

