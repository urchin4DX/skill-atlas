import {
  BookOpen,
  FlaskConical,
  Bookmark,
  Notebook,
  Library,
  Palette,
  Trees,
  Bone,
  Camera,
  Gamepad2,
  AudioLines,
  Download,
  Upload,
  Image,
  Feather,
  GalleryHorizontal,
  Settings2,
  Maximize,
  Minimize,
  Rotate3d,
  RotateCcw,
  Play,
  Pause,
  Hand,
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
  Notebook,
  Library,
  Palette,
  Trees,
  Bone,
  Camera,
  Gamepad2,
  AudioLines,
  Download,
  Upload,
  Image,
  Feather,
  GalleryHorizontal,
  Settings2,
  Maximize,
  Minimize,
  Rotate3d,
  RotateCcw,
  Play,
  Pause,
  Hand,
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
  const [, attrs, paths] = typeof key === 'string' ? icons[key] : key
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
