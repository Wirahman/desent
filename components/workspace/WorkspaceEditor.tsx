'use client';

import { useEffect, useRef, useState } from 'react';
import {
  Circle,
  Group,
  Layer,
  Line,
  Rect,
  Stage,
  Tag,
  Text,
  Image as KonvaImage,
  Label,
} from 'react-konva';
import type Konva from 'konva';
import useImage from 'use-image';
import { useWorkspaceStore, type WorkspaceItem } from '@/store/useWorkspaceStore';

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

function DraggableItem({
  item,
  bounds,
}: {
  item: WorkspaceItem;
  bounds: { width: number; height: number };
}) {
  const [image, status] = useImage(item.image ?? '');
  const updateItemPosition = useWorkspaceStore((state) => state.updateItemPosition);
  const updateDraggingStatus = useWorkspaceStore((state) => state.updateDraggingStatus);
  const selectedItemId = useWorkspaceStore((state) => state.selectedItemId);
  const selectItem = useWorkspaceStore((state) => state.selectItem);

  const isSelected = selectedItemId === item.id;
  const hasImage = status === 'loaded' && Boolean(image);

  const applyCursor = (event: Konva.KonvaEventObject<MouseEvent>, value: string) => {
    const stage = event.target.getStage();
    if (stage) {
      stage.container().style.cursor = value;
    }
  };

  return (
    <Group
      x={item.x}
      y={item.y}
      draggable
      onClick={() => selectItem(item.id)}
      onTap={() => selectItem(item.id)}
      onDragStart={(event) => {
        updateDraggingStatus(item.id, true);
        selectItem(item.id);
        applyCursor(event, 'grabbing');
      }}
      onDragMove={(event) => {
        const nextX = clamp(event.target.x(), 12, Math.max(12, bounds.width - item.width - 12));
        const nextY = clamp(
          event.target.y(),
          12,
          Math.max(12, bounds.height - item.height - 12)
        );

        event.target.position({ x: nextX, y: nextY });
      }}
      onDragEnd={(event) => {
        updateDraggingStatus(item.id, false);
        applyCursor(event, 'grab');

        const x = clamp(event.target.x(), 12, Math.max(12, bounds.width - item.width - 12));
        const y = clamp(event.target.y(), 12, Math.max(12, bounds.height - item.height - 12));
        updateItemPosition(item.id, x, y);
      }}
      onMouseEnter={(event) => applyCursor(event, 'grab')}
      onMouseLeave={(event) => applyCursor(event, 'default')}
      opacity={item.isDragging ? 0.88 : 1}
      scaleX={item.isDragging ? 1.02 : 1}
      scaleY={item.isDragging ? 1.02 : 1}
    >
      <Rect
        x={8}
        y={item.height - 12}
        width={item.width - 16}
        height={16}
        cornerRadius={999}
        fill="rgba(15, 23, 42, 0.16)"
        shadowColor="rgba(15, 23, 42, 0.18)"
        shadowBlur={12}
      />

      {hasImage ? (
        <KonvaImage image={image} width={item.width} height={item.height} />
      ) : (
        <>
          <Rect
            width={item.width}
            height={item.height}
            cornerRadius={24}
            fill={item.fill}
            stroke={item.stroke}
            strokeWidth={isSelected ? 4 : 2}
            shadowColor="rgba(15, 23, 42, 0.16)"
            shadowBlur={24}
            shadowOffset={{ x: 0, y: 14 }}
            shadowOpacity={0.18}
          />
          <Rect
            x={10}
            y={10}
            width={item.width - 20}
            height={item.height - 20}
            cornerRadius={18}
            fill="rgba(255,255,255,0.26)"
          />
          <Circle x={item.width - 22} y={22} radius={6} fill={item.stroke} opacity={0.9} />
          <Text
            x={16}
            y={18}
            width={item.width - 32}
            text={item.label}
            fontSize={12}
            fontStyle="bold"
            letterSpacing={2}
            fill={item.stroke}
          />
          <Text
            x={16}
            y={item.height / 2 - 18}
            width={item.width - 32}
            align="center"
            text={item.name}
            fontSize={16}
            fontStyle="bold"
            fill="#0f172a"
          />
        </>
      )}

      {isSelected && (
        <>
          <Rect
            x={-6}
            y={-6}
            width={item.width + 12}
            height={item.height + 12}
            cornerRadius={28}
            stroke="#00E676"
            strokeWidth={3}
            dash={[10, 8]}
          />
          <Label x={item.width / 2 - 42} y={-34}>
            <Tag fill="#0f172a" cornerRadius={999} />
            <Text
              padding={10}
              text="Selected"
              fill="#ffffff"
              fontSize={12}
              fontStyle="bold"
            />
          </Label>
        </>
      )}
    </Group>
  );
}

interface WorkspaceEditorProps {
  onCatalogDrop?: (payload: { productId: string; x: number; y: number }) => void;
}

export default function WorkspaceEditor({ onCatalogDrop }: WorkspaceEditorProps) {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const placedItems = useWorkspaceStore((state) => state.placedItems);
  const selectItem = useWorkspaceStore((state) => state.selectItem);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [isDropTarget, setIsDropTarget] = useState(false);

  useEffect(() => {
    const node = viewportRef.current;
    if (!node) {
      return undefined;
    }

    const updateSize = () => {
      const nextDimensions = {
        width: node.clientWidth,
        height: node.clientHeight,
      };

      setDimensions((current) => {
        if (
          current.width === nextDimensions.width &&
          current.height === nextDimensions.height
        ) {
          return current;
        }

        return nextDimensions;
      });
    };

    updateSize();

    const resizeObserver = new ResizeObserver(() => updateSize());
    resizeObserver.observe(node);

    return () => resizeObserver.disconnect();
  }, []);

  return (
    <div
      className="relative size-full overflow-hidden rounded-[28px] border border-slate-200/80 bg-[linear-gradient(180deg,#fdfefe_0%,#edf6ff_100%)]"
      onDragOver={(event) => {
        event.preventDefault();
        setIsDropTarget(true);
      }}
      onDragEnter={(event) => {
        event.preventDefault();
        setIsDropTarget(true);
      }}
      onDragLeave={(event) => {
        if (event.currentTarget.contains(event.relatedTarget as Node | null)) {
          return;
        }

        setIsDropTarget(false);
      }}
      onDrop={(event) => {
        event.preventDefault();
        setIsDropTarget(false);

        if (!onCatalogDrop || !viewportRef.current) {
          return;
        }

        const rawPayload = event.dataTransfer.getData('application/x-workspace-product');
        if (!rawPayload) {
          return;
        }

        try {
          const payload = JSON.parse(rawPayload) as { productId?: string; width?: number; height?: number };
          if (!payload.productId) {
            return;
          }

          const rect = viewportRef.current.getBoundingClientRect();
          const width = payload.width ?? 120;
          const height = payload.height ?? 120;
          const x = clamp(event.clientX - rect.left - width / 2, 12, Math.max(12, rect.width - width - 12));
          const y = clamp(event.clientY - rect.top - height / 2, 12, Math.max(12, rect.height - height - 12));

          onCatalogDrop({
            productId: payload.productId,
            x,
            y,
          });
        } catch {
          return;
        }
      }}
    >
      <div
        ref={viewportRef}
        className="absolute inset-0"
      />
      <div
        className={`pointer-events-none absolute inset-0 z-10 rounded-[28px] border-2 border-dashed transition ${
          isDropTarget
            ? 'border-monis-accent bg-monis-accent/10'
            : 'border-transparent bg-transparent'
        }`}
      />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(0,230,118,0.16),transparent_26%),radial-gradient(circle_at_bottom_right,rgba(59,130,246,0.12),transparent_24%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-40">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              'linear-gradient(rgba(15,23,42,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.08) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
      </div>
      <div className="pointer-events-none absolute inset-x-8 bottom-6 h-20 rounded-full bg-[radial-gradient(circle,rgba(15,23,42,0.08),transparent_72%)] blur-2xl" />

      {placedItems.length === 0 && (
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-6">
          <div className="max-w-md rounded-[28px] border border-white/80 bg-white/80 px-8 py-7 text-center shadow-[0_20px_60px_rgba(15,23,42,0.08)] backdrop-blur-md">
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-slate-500">
              Empty Studio
            </p>
            <h4 className="mt-3 text-2xl font-semibold tracking-tight text-slate-950">
              Tarik mood board kamu dari kiri.
            </h4>
            <p className="mt-3 text-sm leading-7 text-slate-500">
              Klik item dari katalog untuk menambahkannya ke canvas, lalu geser
              posisinya sampai komposisinya pas.
            </p>
          </div>
        </div>
      )}

      {dimensions.width > 0 && dimensions.height > 0 && (
        <div className="absolute inset-0 z-20">
          <Stage
            width={dimensions.width}
            height={dimensions.height}
            onMouseDown={(event) => {
              if (event.target === event.target.getStage()) {
                selectItem(null);
              }
            }}
            onTouchStart={(event) => {
              if (event.target === event.target.getStage()) {
                selectItem(null);
              }
            }}
          >
            <Layer listening={false}>
              <Line
                points={[
                  dimensions.width * 0.08,
                  dimensions.height * 0.76,
                  dimensions.width * 0.92,
                  dimensions.height * 0.76,
                ]}
                stroke="rgba(15, 23, 42, 0.12)"
                strokeWidth={4}
                lineCap="round"
              />
            </Layer>

            <Layer>
              {placedItems.map((item) => (
                <DraggableItem
                  key={item.id}
                  item={item}
                  bounds={dimensions}
                />
              ))}
            </Layer>
          </Stage>
        </div>
      )}
    </div>
  );
}
