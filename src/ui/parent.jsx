import React from 'react';
import Child from './child';
import Childone from './child-01'

function Parent() {
    const parentStyle = {
        textAlign: 'center',  
    };

    return (


        // <Child propName={value} />



        <div style={parentStyle}>
            <h1>Welcome to the Parent Component!</h1>
            <Child name="Jiya" age={25} city="New York" />
            <Childone name="jiya" age={28} city="San Francisco" />
        </div>
    );
}

export default Parent;