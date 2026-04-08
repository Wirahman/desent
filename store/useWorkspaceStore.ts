import { create } from 'zustand';
import { v4 as uuidv4 } from 'uuid';

export interface WorkspaceItem {
  id: string;
  productId: string;
  name: string;
  category: string;
  x: number;
  y: number;
  image?: string;
  width: number;
  height: number;
  fill: string;
  stroke: string;
  label: string;
  isDragging: boolean;
}

interface WorkspaceState {
  placedItems: WorkspaceItem[];
  selectedItemId: string | null;

  addItem: (item: Omit<WorkspaceItem, 'id' | 'isDragging'>) => void;

  updateItemPosition: (id: string, x: number, y: number) => void;

  updateDraggingStatus: (id: string, isDragging: boolean) => void;
  selectItem: (id: string | null) => void;
  removeItem: (id: string) => void;
  clearItems: () => void;
}

export const useWorkspaceStore = create<WorkspaceState>((set) => ({
  placedItems: [],
  selectedItemId: null,

  addItem: (item) => set((state) => {
    const nextItem = { ...item, id: uuidv4(), isDragging: false };

    return {
      placedItems: [...state.placedItems, nextItem],
      selectedItemId: nextItem.id,
    };
  }),

  updateItemPosition: (id, x, y) => set((state) => ({
    placedItems: state.placedItems.map((item) =>
      item.id === id ? { ...item, x, y } : item
    ),
  })),

  updateDraggingStatus: (id, isDragging) => set((state) => ({
    placedItems: state.placedItems.map((item) =>
      item.id === id ? { ...item, isDragging } : item
    ),
  })),

  selectItem: (id) => set(() => ({
    selectedItemId: id,
  })),

  removeItem: (id) => set((state) => ({
    placedItems: state.placedItems.filter((item) => item.id !== id),
    selectedItemId: state.selectedItemId === id ? null : state.selectedItemId,
  })),

  clearItems: () => set(() => ({
    placedItems: [],
    selectedItemId: null,
  })),
}));
