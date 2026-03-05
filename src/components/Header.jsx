const Header = () => {

    return(
     <header className="mx-3 container">
        <nav className="container mx-auto max-w-7xl px-3 my-1 border-0.5 border-b-gray-600"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div className="text-3xl font-bold text-blue-700">MyCart</div>

          <div>
            <ul 
                style={{
                display: "flex",
                listStyle: "none",
                alignItems: "center",
                gap: "15px",
              }}
            >
              <li className="text-blue-700 font-medium hover:bg-blue-700 hover:text-white px-2 py-0.5 rounded">Home</li>
              <li className="text-blue-700 font-medium hover:bg-blue-700 hover:text-white px-2 py-0.5 rounded">Products</li>   
            </ul>
          </div>
        </nav>
      </header>     
    );
};


export default Header;

    
