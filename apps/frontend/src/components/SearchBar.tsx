import React, {useState, useEffect} from 'react';
import Fuse from 'fuse.js';

const SearchBar = () => {

    // what users enter in the search bar
    const [searchQuery, setSearchQuery] = useState('');
    // list of search results that will show oncd something is entered in the search bar
    const [filteredResults, setFilteredResults] = useState('');

    // will update searchQuery everytime user types something and then run search on the new query
    const handleSearchChange = (event) => {
        const query = event.target.value; // what user enters in the bar
        setSearchQuery(query);
    }

    const extractContent = () => {
        const elements = document.querySelectorAll('*');
        const content = [];

        elements.forEach((element) => {
            if (element && element.offsetParent !== null && element.textContent.trim()) {
                textContent.push({
                    text: element.textContent.trim(),
                    element: element,

                });
            }
        })
    }




    return (
        // search box component from ready made ui
        <div className="bg-[#F2F2F2] flex px-5 py-3 rounded-md border-2 border-white overflow-hidden max-w-md mx-auto">
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 192.904 192.904"
                width="16px"
                className="fill-[#122140] mr-3 rotate-90"
            >
                <path d="m190.707 180.101-47.078-47.077c11.702-14.072 18.752-32.142 18.752-51.831C162.381 36.423 125.959 0 81.191 0 36.422 0 0 36.423 0 81.193c0 44.767 36.422 81.187 81.191 81.187 19.688 0 37.759-7.049 51.831-18.751l47.079 47.078a7.474 7.474 0 0 0 5.303 2.197 7.498 7.498 0 0 0 5.303-12.803zM15 81.193C15 44.694 44.693 15 81.191 15c36.497 0 66.189 29.694 66.189 66.193 0 36.496-29.692 66.187-66.189 66.187C44.693 147.38 15 117.689 15 81.193z"></path>
            </svg>
            <input
                type="email"
                placeholder="Search the Website"
                className="w-full outline-none bg-transparent text-[#122140] text-sm"
            />
        </div>

    )

}

export default SearchBar;