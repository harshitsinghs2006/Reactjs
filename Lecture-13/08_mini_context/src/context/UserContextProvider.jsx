// THIS IS A JSX FILE UNLIKE THE UserContext.

import React from 'react';
import UserContext from './UserContext';

const UserContextProvider = ({children}) => {
    const[user, setUser] = React.useState(null);
    return (
        <UserContext.Provider>
            {children}
        </UserContext.Provider>
        

    )
}

export default UserContextProvider