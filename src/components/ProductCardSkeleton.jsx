function ProductCardSkeleton() {
  return (
    <div className="flex flex-col rounded-2xl border border-gray-100 bg-white overflow-hidden animate-pulse">
      <div className="aspect-square bg-gray-100" />
      <div className="flex flex-col gap-2 p-4">
        <div className="h-2.5 w-1/3 bg-gray-100 rounded-full" />
        <div className="h-3.5 w-4/5 bg-gray-100 rounded-full" />
        <div className="flex items-center justify-between mt-1">
          <div className="h-3.5 w-12 bg-gray-100 rounded-full" />
          <div className="h-4 w-16 bg-gray-100 rounded-full" />
        </div>
      </div>
    </div>
  );
}

export default ProductCardSkeleton;
