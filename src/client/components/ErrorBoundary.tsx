import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || 'Lỗi hiển thị không mong muốn.',
    };
  }

  override componentDidCatch(_error: Error, _info: ErrorInfo): void {
    // Recovery UI prevents blank screen; state already holds safe diagnostic message
  }

  private handleReload = () => {
    window.location.reload();
  };

  private handleReturnHome = () => {
    window.location.assign('/');
  };

  override render(): ReactNode {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div className="app-shell">
        <main className="app-main">
          <section className="paper-sheet stack-md" role="alert">
            <span className="eyebrow-pill">BẢO VỆ PHIÊN HỌC · KHÔI PHỤC HIỂN THỊ</span>
            <h1 className="title-section">Trang vừa gặp sự cố tạm thời trong quá trình xử lý.</h1>
            <p className="text-muted text-sm prose-measure">
              Tiến độ học và thẻ ghi nhớ của bạn vẫn được giữ an toàn trong bộ nhớ trình duyệt và đám mây. Hãy tải lại trang hoặc quay về Trang chủ.
            </p>
            <p className="mono-folio text-xs text-muted">{this.state.errorMessage}</p>
            <div className="row-wrap">
              <button type="button" className="btn btn-primary" onClick={this.handleReload}>
                Tải lại trang
              </button>
              <button type="button" className="btn" onClick={this.handleReturnHome}>
                Về Trang chủ
              </button>
            </div>
          </section>
        </main>
      </div>
    );
  }
}
