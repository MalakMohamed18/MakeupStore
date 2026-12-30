import ShadeFinder from '@/components/ShadeFinder';
import { shadeFinderData } from '@/lib/products';

export const metadata = {
  title: 'دليل الدرجات',
  description: 'تلات أسئلة وبنطلعلك درجة الأساس والكونسيلر من الكتالوج نفسه.',
};

export default function ShadeFinderPage() {
  return <ShadeFinder items={shadeFinderData()} />;
}
