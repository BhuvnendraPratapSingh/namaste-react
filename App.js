        const heading = React.createElement("div",{id:"parent"},[
                React.createElement("div",{id:"child"},[
                        React.createElement("h1",{},"'m an h1 tag"),
                        React.createElement("h2",{},"'m an h2 tag"),
                ]),
                React.createElement("div",{id:"child2"},[
                        React.createElement("h1",{},"'m an h1 tag"),
                        React.createElement("h2",{},"'m an h2 tag"),
                ]),
        ]);
        
        console.log(parent);

        const root = ReactDOM.createRoot(document.getElementById("root"));

        root.render(parent);
        