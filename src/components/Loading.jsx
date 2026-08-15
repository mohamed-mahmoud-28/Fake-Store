import { FaSpinner } from 'react-icons/fa';

export default function Loading({ message = "Loading..." }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <FaSpinner className="text-4xl text-blue-600 animate-spin mb-4" />
      <p className="text-xl text-gray-700 font-medium">{message}</p>
    </div>
  );
}
