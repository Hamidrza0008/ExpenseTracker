import { Navbar } from "../Components/Navbar";
import Cards from "../Components/Cards";
import { Recents } from "../Components/Recents";
import { Chart } from "../Components/Chart";
import Categories from "../Components/Catagories";

export function Home() {
  return (
    <div className="flex flex-col pb-12 bg-gray-800 min-h-screen text-gray-100 p-4 md:p-6 space-y-6">


      {/* Highlights Section */}

      {/* Recent Transactions Preview */}
      <div>
        <Recents />
      </div>

      {/* Income & Expense Charts Preview */}
      <div>
        <h3 className="text-gray-300 font-semibold mb-2 text-lg">Income & Expense Overview</h3>
        <Chart />
      </div>

      {/* Categories Preview */}
      <div>
        <h3 className="text-gray-300 font-semibold mb-2 text-lg">Categories Overview</h3>
        <Categories />
      </div>
    </div>
  );
}
