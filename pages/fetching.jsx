import { useQuery } from '@tanstack/react-query'

export default function Example() {
  const { isPending, error, data } = useQuery({
    queryKey: ['repoData'],
    queryFn: () =>
      fetch('https://jsonplaceholder.typicode.com/comments').then((res) =>
        res.json(),
      ),
  })

  if (isPending) return 'Loading...'

  if (error) return 'An error has occurred: ' + error.message

  const newData = data;
  console.log(newData);
  return (

   <div>
     {newData.map((data, key) => (
       <div key={key.id} class="max-w-sm p-6 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
    <a href="#">
        <h5 class="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Name: {data.name}</h5>
    </a>
    <p class="mb-3 font-normal text-gray-700 dark:text-gray-400">Email: {data.email}</p>
    <p class="mb-3 font-normal text-gray-700 dark:text-gray-400">Comment: {data.body}</p>
   </div>
     )
    )}
  </div>
  )}

