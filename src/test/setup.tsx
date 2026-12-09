import '@testing-library/jest-dom';
import { vi } from 'vitest';

vi.mock('lucide-react', () => ({
  Building2: () => <svg data-testid="building2" />,
  Users: () => <svg data-testid="users" />,
  AlertTriangle: () => <svg data-testid="alert" />,
  FileText: () => <svg data-testid="filetext" />,
  ChevronUp: () => <svg data-testid="chevron-up" />,
  ChevronDown: () => <svg data-testid="chevron-down" />,
  X: () => <svg data-testid="x" />,
  CheckCircle: () => <svg data-testid="check" />,
  Clock: () => <svg data-testid="clock" />,
  AlertCircle: () => <svg data-testid="alert-circle" />,
  Calendar: () => <svg data-testid="calendar" />,
  Sun: () => <svg data-testid="sun" />,
  Moon: () => <svg data-testid="moon" />,
}));
