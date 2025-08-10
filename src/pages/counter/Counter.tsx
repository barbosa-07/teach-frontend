import { useAppDispatch, useAppSelector } from "../../store/app/hooks";
import {
  decrement,
  increment,
} from "../../store/app/features/counter/counterSlice";
import { Button } from "@/components/ui/button";
import { BarChart3, Users, BookOpen, TrendingUp } from "lucide-react";

const Counter = () => {
  const count = useAppSelector((state) => state.counter.value);
  const dispatch = useAppDispatch();

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600">Welcome to your Teach AI dashboard</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">
                Total Students
              </p>
              <p className="text-2xl font-bold text-gray-900">1,234</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <BookOpen className="w-6 h-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">
                Active Lessons
              </p>
              <p className="text-2xl font-bold text-gray-900">56</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 rounded-lg">
              <BarChart3 className="w-6 h-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">
                Completion Rate
              </p>
              <p className="text-2xl font-bold text-gray-900">87%</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <div className="p-2 bg-orange-100 rounded-lg">
              <TrendingUp className="w-6 h-6 text-orange-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">AI Score</p>
              <p className="text-2xl font-bold text-gray-900">9.2</p>
            </div>
          </div>
        </div>
      </div>

      {/* Counter Demo Section */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Counter Demo
        </h2>
        <p className="text-gray-600 mb-4">
          This is a demo counter using Redux Toolkit
        </p>
        <div className="flex items-center gap-4">
          <p className="text-2xl font-bold text-gray-900">Count: {count}</p>
          <Button
            onClick={() => dispatch(increment())}
            className="bg-blue-600 hover:bg-blue-700"
          >
            Increment
          </Button>
          <Button onClick={() => dispatch(decrement())} variant="outline">
            Decrement
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Counter;
