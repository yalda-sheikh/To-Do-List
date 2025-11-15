import './App.css'
import { AppDataProvider } from './components/Newconext'
import Todo from './components/Todo'

export default function App() {


  return (
    <AppDataProvider>
    <Todo />
    </AppDataProvider>

  )
}


