type AdSlotProps = {
  placement?: string;
};

export function AdSlot({ placement = "content" }: AdSlotProps) {
  return (
    <aside className="ad-slot" aria-label="Advertisement">
      <span>Advertisement</span>
      <div data-ad-placement={placement}>Reserved ad space</div>
    </aside>
  );
}
