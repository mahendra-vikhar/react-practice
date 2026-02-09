import { ListBox } from 'primereact/listbox';
import './ListGroup.css';

export interface ListGroupHtmlProps {
    selectedCity: string | null;
    setSelectedCity: (city: string | null) => void;
    cities: { name: string; code: string }[];
}

function ListGroupHtml({ selectedCity, setSelectedCity, cities }: ListGroupHtmlProps) {
    return (
        <div className="ListGroupClass">
            <h3 className="h3 mt-3 pb-2 mb-5 pl-1 border-b-1">Select City</h3>
            <ListBox
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.value)}
                options={cities}
                optionLabel="name"
                optionValue="code"
                className="w-full md:w-14rem"
            />
        </div>
    );
}

export default ListGroupHtml;