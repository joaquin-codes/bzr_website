export interface TaskbarWindows {
  id: string
  title: string
  isOpen: boolean
  isMinimized: boolean
}

export interface TaskbarProps {
  windows: TaskbarWindows[]
  onWindowClick: (id: string) => void
  accentColor: string
}

