import {
  BookOpen,
  FlaskConical,
  Bookmark,
  Search,
  Settings2,
  Maximize,
  Minimize,
  Rotate3d,
  RotateCcw,
  Play,
  Pause,
  Hand,
  Undo2,
  Redo2,
  SplitSquareHorizontal,
  Dices,
  Save,
  Copy,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  X,
  Lock,
  LockOpen,
  SlidersHorizontal,
  Layers,
  Lightbulb,
  Check,
  Gauge,
  Plus,
  Minus,
  PanelRightClose,
  PanelRightOpen,
  Trash2,
  ArrowRight,
  Shuffle,
  Info,
  Box,
  MousePointer2,
  Scan,
  Orbit,
  Heart,
  WandSparkles,
  FolderOpen,
  ClipboardPaste,
  Activity,
  Grid2x2,
  BookMarked,
} from 'lucide'
const icons = {
  BookOpen,
  FlaskConical,
  Bookmark,
  Search,
  Settings2,
  Maximize,
  Minimize,
  Rotate3d,
  RotateCcw,
  Play,
  Pause,
  Hand,
  Undo2,
  Redo2,
  SplitSquareHorizontal,
  Dices,
  Save,
  Copy,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  X,
  Lock,
  LockOpen,
  SlidersHorizontal,
  Layers,
  Lightbulb,
  Check,
  Gauge,
  Plus,
  Minus,
  PanelRightClose,
  PanelRightOpen,
  Trash2,
  ArrowRight,
  Shuffle,
  Info,
  Box,
  MousePointer2,
  Scan,
  Orbit,
  Heart,
  WandSparkles,
  FolderOpen,
  ClipboardPaste,
  Activity,
  Grid2x2,
  BookMarked,
}
export function icon(key, size = 18) {
  const [, attrs, paths] = icons[key]
  return (
    '<svg aria-hidden="true" width="' +
    size +
    '" height="' +
    size +
    '" viewBox="' +
    attrs.viewBox +
    '" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
    paths
      .map(
        ([tag, props]) =>
          '<' +
          tag +
          ' ' +
          Object.entries(props)
            .map(([k, v]) => k + '="' + v + '"')
            .join(' ') +
          '/>',
      )
      .join('') +
    '</svg>'
  )
}
