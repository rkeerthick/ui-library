import { useState } from "react";
import {
  Button,
  Input,
  Textarea,
  Select,
  Checkbox,
  Radio,
  Switch,
  Slider,
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Badge,
  Alert,
  Avatar,
  Dialog,
  Dropdown,
  Toast,
  Tabs,
  Accordion,
  Progress,
  Spinner,
  Tooltip,
  Popover,
  Skeleton,
  Table,
  Pagination,
  Breadcrumb,
} from "../../core/src";
import "./App.css";

function App() {
  // State management
  const [selectedNav, setSelectedNav] = useState("overview");
  const [inputValue, setInputValue] = useState("");
  const [textareaValue, setTextareaValue] = useState("");
  const [selectValue, setSelectValue] = useState("");
  const [checkboxValue, setCheckboxValue] = useState(false);
  const [radioValue, setRadioValue] = useState("option1");
  const [switchValue, setSwitchValue] = useState(false);
  const [sliderValue, setSliderValue] = useState(50);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [toasts, setToasts] = useState<
    {
      id: string;
      message: string;
      variant: "info" | "success" | "warning" | "error";
      duration?: number;
      position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center' | 'bottom-center';
    }[]
  >([]);

  // Navigation items
  const navigationItems = [
    { id: "overview", label: "📚 Overview" },
    { id: "forms", label: "📝 Forms" },
    { id: "data", label: "📊 Data Display" },
    { id: "feedback", label: "💬 Feedback" },
    { id: "overlay", label: "🎭 Overlay" },
    { id: "navigation", label: "🧭 Navigation" },
  ];

  // Sample data for components
  const selectOptions = [
    { value: "option1", label: "Option 1" },
    { value: "option2", label: "Option 2" },
    { value: "option3", label: "Option 3" },
  ];

  const radioOptions = [
    { value: "option1", label: "Option 1" },
    { value: "option2", label: "Option 2" },
    { value: "option3", label: "Option 3" },
  ];

  const accordionItems = [
    {
      id: "1",
      title: "What is UImania?",
      content:
        "UImania is a comprehensive React component library with 25+ production-ready components.",
    },
    {
      id: "2",
      title: "How do I install it?",
      content: "Simply run: npm install uimania-ui-library",
    },
    {
      id: "3",
      title: "Is it free?",
      content: "Yes! UImania is completely free and open source.",
    },
  ];

  const tabItems = [
    {
      id: "profile",
      label: "Profile",
      content: (
        <div>
          <h3>Profile Settings</h3>
          <p>Manage your profile information here.</p>
        </div>
      ),
    },
    {
      id: "settings",
      label: "Settings",
      content: (
        <div>
          <h3>General Settings</h3>
          <p>Configure your application settings.</p>
        </div>
      ),
    },
    {
      id: "messages",
      label: "Messages",
      content: (
        <div>
          <h3>Your Messages</h3>
          <p>View and manage your messages.</p>
        </div>
      ),
    },
  ];

  const tableData = [
    { id: 1, name: "John Doe", email: "john@example.com", role: "Admin" },
    { id: 2, name: "Jane Smith", email: "jane@example.com", role: "User" },
    { id: 3, name: "Bob Johnson", email: "bob@example.com", role: "User" },
    {
      id: 4,
      name: "Alice Williams",
      email: "alice@example.com",
      role: "Admin",
    },
  ];

  const tableColumns = [
    { key: "id", header: "ID", width: "80px" },
    { key: "name", header: "Name" },
    { key: "email", header: "Email" },
    {
      key: "role",
      header: "Role",
      render: (item) => (
        <Badge variant={item.role === "Admin" ? "success" : "default"}>
          {item.role}
        </Badge>
      ),
    },
  ];

  const breadcrumbItems = [
    { label: "Home", onClick: () => console.log("Home") },
    { label: "Components", onClick: () => console.log("Components") },
    { label: "Button" },
  ];

  const dropdownItems = [
    { label: "Profile", onClick: () => console.log("Profile") },
    { label: "Settings", onClick: () => console.log("Settings") },
    { divider: true },
    { label: "Logout", onClick: () => console.log("Logout") },
  ];

  // Toast management
  const addToast = (variant: "info" | "success" | "warning" | "error") => {
    const id = Math.random().toString(36);
    setToasts([
      ...toasts,
      { id, message: `This is a ${variant} toast!`, variant },
    ]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  };

  // Code block component
  const CodeBlock = ({ code }: { code: string }) => (
    <div className="code-block">
      <button
        className="copy-btn"
        onClick={() => navigator.clipboard.writeText(code)}
      >
        Copy
      </button>
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  );

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <h1>UImania</h1>
          <p>A Beautiful React Component Library</p>
          <div className="header-buttons">
            <Button variant="primary" size="lg">
              Get Started
            </Button>
            <Button variant="outline" size="lg">
              View on GitHub
            </Button>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="navigation">
        <div className="nav-container">
          {navigationItems.map((item) => (
            <button
              key={item.id}
              className={`nav-item ${
                selectedNav === item.id ? "nav-item--active" : ""
              }`}
              onClick={() => setSelectedNav(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </nav>

      {/* Main Content */}
      <main className="main-content">
        {/* Overview Section */}
        {selectedNav === "overview" && (
          <div className="section">
            <Card className="feature-card">
              <CardHeader>Quick Start</CardHeader>
              <CardBody>
                <h3>Installation</h3>
                <CodeBlock code="npm install uimania-ui-library" />

                <h3>Basic Usage</h3>
                <CodeBlock
                  code={`import { Button, Input, Card } from 'uimania-ui-library';

function App() {
  return (
    <Card>
      <h1>Hello UImania!</h1>
      <Input placeholder="Enter text" />
      <Button variant="primary">Submit</Button>
    </Card>
  );
}`}
                />
              </CardBody>
            </Card>

            <div className="features-grid">
              <Card className="feature-card">
                <CardBody>
                  <div className="feature-icon">🎨</div>
                  <h3>25+ Components</h3>
                  <p>
                    Complete set of production-ready components for any project
                  </p>
                </CardBody>
              </Card>
              <Card className="feature-card">
                <CardBody>
                  <div className="feature-icon">⚡</div>
                  <h3>TypeScript</h3>
                  <p>Fully typed with excellent IntelliSense support</p>
                </CardBody>
              </Card>
              <Card className="feature-card">
                <CardBody>
                  <div className="feature-icon">📱</div>
                  <h3>Responsive</h3>
                  <p>Mobile-first design that works on all devices</p>
                </CardBody>
              </Card>
              <Card className="feature-card">
                <CardBody>
                  <div className="feature-icon">🎭</div>
                  <h3>Customizable</h3>
                  <p>Easy to customize with CSS and props</p>
                </CardBody>
              </Card>
            </div>
          </div>
        )}

        {/* Forms Section */}
        {selectedNav === "forms" && (
          <div className="section">
            <Card className="component-card">
              <CardHeader>Button</CardHeader>
              <CardBody>
                <div className="demo-area">
                  <Button variant="primary">Primary</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="outline">Outline</Button>
                  <Button variant="ghost">Ghost</Button>
                  <Button variant="destructive">Destructive</Button>
                  <Button variant="primary" size="sm">
                    Small
                  </Button>
                  <Button variant="primary" size="lg">
                    Large
                  </Button>
                  <Button variant="primary" loading>
                    Loading
                  </Button>
                </div>
                <CodeBlock
                  code={`<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button size="sm">Small</Button>
<Button loading>Loading</Button>`}
                />
              </CardBody>
            </Card>

            <Card className="component-card">
              <CardHeader>Input</CardHeader>
              <CardBody>
                <div className="demo-area-vertical">
                  <Input
                    label="Username"
                    placeholder="Enter username"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                  />
                  <Input
                    label="Email"
                    type="email"
                    placeholder="Enter email"
                  />
                  <Input
                    label="Password"
                    type="password"
                    error="Password must be at least 8 characters"
                  />
                </div>
                <CodeBlock
                  code={`<Input 
  label="Username"
  placeholder="Enter username"
  value={value}
  onChange={(e) => setValue(e.target.value)}
/>
<Input 
  label="Email"
  type="email"
  error="Invalid email"
/>`}
                />
              </CardBody>
            </Card>

            <Card className="component-card">
              <CardHeader>Textarea</CardHeader>
              <CardBody>
                <div className="demo-area-vertical">
                  <Textarea
                    label="Description"
                    placeholder="Enter description"
                    value={textareaValue}
                    onChange={(e) => setTextareaValue(e.target.value)}
                  />
                </div>
                <CodeBlock
                  code={`<Textarea 
  label="Description"
  placeholder="Enter description"
  value={value}
  onChange={(e) => setValue(e.target.value)}
/>`}
                />
              </CardBody>
            </Card>

            <Card className="component-card">
              <CardHeader>Select</CardHeader>
              <CardBody>
                <div className="demo-area-vertical">
                  <Select
                    label="Choose an option"
                    options={selectOptions}
                    value={selectValue}
                    onChange={setSelectValue}
                    placeholder="Select an option"
                  />
                </div>
                <CodeBlock
                  code={`<Select 
  label="Choose an option"
  options={options}
  value={value}
  onChange={setValue}
/>`}
                />
              </CardBody>
            </Card>

            <Card className="component-card">
              <CardHeader>Checkbox & Radio</CardHeader>
              <CardBody>
                <div className="demo-area-vertical">
                  <Checkbox
                    label="Accept terms and conditions"
                    checked={checkboxValue}
                    onChange={(e) => setCheckboxValue(e.target.checked)}
                  />
                  <div style={{ marginTop: "16px" }}>
                    <Radio
                      name="example"
                      options={radioOptions}
                      value={radioValue}
                      onChange={setRadioValue}
                    />
                  </div>
                </div>
                <CodeBlock
                  code={`<Checkbox 
  label="Accept terms"
  checked={checked}
  onChange={(e) => setChecked(e.target.checked)}
/>
<Radio 
  options={options}
  value={value}
  onChange={setValue}
/>`}
                />
              </CardBody>
            </Card>

            <Card className="component-card">
              <CardHeader>Switch</CardHeader>
              <CardBody>
                <div className="demo-area-vertical">
                  <Switch
                    checked={switchValue}
                    onChange={setSwitchValue}
                    label="Enable notifications"
                  />
                </div>
                <CodeBlock
                  code={`<Switch 
  checked={checked}
  onChange={setChecked}
  label="Enable notifications"
/>`}
                />
              </CardBody>
            </Card>

            <Card className="component-card">
              <CardHeader>Slider</CardHeader>
              <CardBody>
                <div className="demo-area-vertical">
                  <Slider
                    value={sliderValue}
                    onChange={setSliderValue}
                    label="Volume"
                    showValue
                  />
                </div>
                <CodeBlock
                  code={`<Slider 
  value={value}
  onChange={setValue}
  label="Volume"
  showValue
/>`}
                />
              </CardBody>
            </Card>
          </div>
        )}

        {/* Data Display Section */}
        {selectedNav === "data" && (
          <div className="section">
            <Card className="component-card">
              <CardHeader>Card</CardHeader>
              <CardBody>
                <div className="cards-demo">
                  <Card hoverable>
                    <CardHeader>Card Title</CardHeader>
                    <CardBody>This is the card body content.</CardBody>
                    <CardFooter>Card footer</CardFooter>
                  </Card>
                  <Card>
                    <CardBody>
                      <h3 style={{ marginTop: 0 }}>Simple Card</h3>
                      <p>A card without header or footer</p>
                    </CardBody>
                  </Card>
                </div>
                <CodeBlock
                  code={`<Card hoverable>
  <CardHeader>Card Title</CardHeader>
  <CardBody>Content goes here</CardBody>
  <CardFooter>Footer content</CardFooter>
</Card>`}
                />
              </CardBody>
            </Card>

            <Card className="component-card">
              <CardHeader>Badge</CardHeader>
              <CardBody>
                <div className="demo-area">
                  <Badge variant="default">Default</Badge>
                  <Badge variant="success">Success</Badge>
                  <Badge variant="warning">Warning</Badge>
                  <Badge variant="error">Error</Badge>
                  <Badge variant="info">Info</Badge>
                  <Badge size="sm">Small</Badge>
                  <Badge size="lg">Large</Badge>
                </div>
                <CodeBlock
                  code={`<Badge variant="success">Success</Badge>
<Badge variant="warning">Warning</Badge>
<Badge variant="error">Error</Badge>`}
                />
              </CardBody>
            </Card>

            <Card className="component-card">
              <CardHeader>Avatar</CardHeader>
              <CardBody>
                <div className="demo-area">
                  <Avatar fallback="JD" size="sm" />
                  <Avatar fallback="Jane Doe" size="md" />
                  <Avatar fallback="Bob Smith" size="lg" />
                  <Avatar fallback="Alice" size="xl" />
                </div>
                <CodeBlock
                  code={`<Avatar fallback="JD" size="md" />
<Avatar src="/avatar.jpg" alt="User" />`}
                />
              </CardBody>
            </Card>

            <Card className="component-card">
              <CardHeader>Tabs</CardHeader>
              <CardBody>
                <Tabs tabs={tabItems} />
                <div style={{ marginTop: "20px" }}>
                  <CodeBlock
                    code={`<Tabs tabs={[
  { id: 'tab1', label: 'Tab 1', content: <Content1 /> },
  { id: 'tab2', label: 'Tab 2', content: <Content2 /> }
]} />`}
                  />
                </div>
              </CardBody>
            </Card>

            <Card className="component-card">
              <CardHeader>Accordion</CardHeader>
              <CardBody>
                <Accordion items={accordionItems} />
                <div style={{ marginTop: "20px" }}>
                  <CodeBlock
                    code={`<Accordion 
  items={items}
  allowMultiple
/>`}
                  />
                </div>
              </CardBody>
            </Card>

            <Card className="component-card">
              <CardHeader>Table</CardHeader>
              <CardBody>
                <Table
                  columns={tableColumns}
                  data={tableData}
                  striped
                  hoverable
                />
                <div style={{ marginTop: "20px" }}>
                  <CodeBlock
                    code={`<Table 
  columns={columns}
  data={data}
  striped
  hoverable
/>`}
                  />
                </div>
              </CardBody>
            </Card>
          </div>
        )}

        {/* Feedback Section */}
        {selectedNav === "feedback" && (
          <div className="section">
            <Card className="component-card">
              <CardHeader>Alert</CardHeader>
              <CardBody>
                <div className="demo-area-vertical">
                  <Alert variant="info" title="Information">
                    This is an informational alert message.
                  </Alert>
                  <Alert variant="success" title="Success">
                    Your changes have been saved successfully!
                  </Alert>
                  <Alert variant="warning" title="Warning">
                    Please review your information before proceeding.
                  </Alert>
                  <Alert variant="error" title="Error">
                    Something went wrong. Please try again.
                  </Alert>
                </div>
                <CodeBlock
                  code={`<Alert variant="success" title="Success">
  Operation completed successfully!
</Alert>`}
                />
              </CardBody>
            </Card>

            <Card className="component-card">
              <CardHeader>Toast</CardHeader>
              <CardBody>
                <div className="demo-area">
                  <Button onClick={() => addToast("info")}>Info Toast</Button>
                  <Button onClick={() => addToast("success")}>
                    Success Toast
                  </Button>
                  <Button onClick={() => addToast("warning")}>
                    Warning Toast
                  </Button>
                  <Button onClick={() => addToast("error")}>Error Toast</Button>
                </div>
                {toasts.map((toast) => (
                  <Toast
                    key={toast.id}
                    message={toast.message}
                    variant={toast.variant}
                    onClose={() =>
                      setToasts(toasts.filter((t) => t.id !== toast.id))
                    }
                  />
                ))}
                <CodeBlock
                  code={`const [toasts, setToasts] = useState([]);

const addToast = () => {
  setToasts([...toasts, { id: Date.now(), message: 'Success!' }]);
};

<Toast message="Success!" variant="success" onClose={removeToast} />`}
                />
              </CardBody>
            </Card>

            <Card className="component-card">
              <CardHeader>Progress</CardHeader>
              <CardBody>
                <div className="demo-area-vertical">
                  <Progress value={25} />
                  <Progress value={50} variant="success" />
                  <Progress value={75} variant="warning" showLabel />
                  <Progress value={90} variant="error" size="lg" showLabel />
                </div>
                <CodeBlock
                  code={`<Progress value={75} showLabel />
<Progress value={50} variant="success" />`}
                />
              </CardBody>
            </Card>

            <Card className="component-card">
              <CardHeader>Spinner</CardHeader>
              <CardBody>
                <div className="demo-area">
                  <Spinner size="sm" />
                  <Spinner size="md" />
                  <Spinner size="lg" />
                  <Spinner size="xl" />
                </div>
                <CodeBlock code={`<Spinner size="md" variant="primary" />`} />
              </CardBody>
            </Card>

            <Card className="component-card">
              <CardHeader>Skeleton</CardHeader>
              <CardBody>
                <div className="demo-area-vertical">
                  <Skeleton variant="text" width="100%" />
                  <Skeleton variant="text" width="80%" />
                  <Skeleton variant="rectangular" width="100%" height={200} />
                  <div
                    style={{ display: "flex", gap: "12px", alignItems: "center" }}
                  >
                    <Skeleton variant="circular" width={40} height={40} />
                    <div style={{ flex: 1 }}>
                      <Skeleton variant="text" width="60%" />
                      <Skeleton variant="text" width="40%" />
                    </div>
                  </div>
                </div>
                <CodeBlock
                  code={`<Skeleton variant="text" width="100%" />
<Skeleton variant="rectangular" height={200} />
<Skeleton variant="circular" width={40} height={40} />`}
                />
              </CardBody>
            </Card>
          </div>
        )}

        {/* Overlay Section */}
        {selectedNav === "overlay" && (
          <div className="section">
            <Card className="component-card">
              <CardHeader>Dialog (Modal)</CardHeader>
              <CardBody>
                <Button onClick={() => setDialogOpen(true)}>Open Dialog</Button>
                <Dialog
                  isOpen={dialogOpen}
                  onClose={() => setDialogOpen(false)}
                  title="Dialog Title"
                  footer={
                    <>
                      <Button
                        variant="outline"
                        onClick={() => setDialogOpen(false)}
                      >
                        Cancel
                      </Button>
                      <Button onClick={() => setDialogOpen(false)}>
                        Confirm
                      </Button>
                    </>
                  }
                >
                  <p>
                    This is the dialog content. You can put any content here.
                  </p>
                </Dialog>
                <div style={{ marginTop: "20px" }}>
                  <CodeBlock
                    code={`<Dialog 
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Dialog Title"
  footer={<Button>Confirm</Button>}
>
  Dialog content
</Dialog>`}
                  />
                </div>
              </CardBody>
            </Card>

            <Card className="component-card">
              <CardHeader>Dropdown</CardHeader>
              <CardBody>
                <Dropdown
                  trigger={<Button>Open Menu</Button>}
                  items={dropdownItems}
                />
                <div style={{ marginTop: "20px" }}>
                  <CodeBlock
                    code={`<Dropdown 
  trigger={<Button>Menu</Button>}
  items={[
    { label: 'Profile', onClick: handleProfile },
    { label: 'Settings', onClick: handleSettings },
    { divider: true },
    { label: 'Logout', onClick: handleLogout }
  ]}
/>`}
                  />
                </div>
              </CardBody>
            </Card>

            <Card className="component-card">
              <CardHeader>Tooltip</CardHeader>
              <CardBody>
                <div className="demo-area">
                  <Tooltip content="This is a tooltip" position="top">
                    <Button>Hover me (top)</Button>
                  </Tooltip>
                  <Tooltip content="Bottom tooltip" position="bottom">
                    <Button>Hover me (bottom)</Button>
                  </Tooltip>
                  <Tooltip content="Left tooltip" position="left">
                    <Button>Hover me (left)</Button>
                  </Tooltip>
                  <Tooltip content="Right tooltip" position="right">
                    <Button>Hover me (right)</Button>
                  </Tooltip>
                </div>
                <CodeBlock
                  code={`<Tooltip content="Tooltip text" position="top">
  <Button>Hover me</Button>
</Tooltip>`}
                />
              </CardBody>
            </Card>

            <Card className="component-card">
              <CardHeader>Popover</CardHeader>
              <CardBody>
                <Popover
                  trigger={<Button>Click me</Button>}
                  content={
                    <div>
                      <h4 style={{ marginTop: 0 }}>Popover Title</h4>
                      <p>This is popover content with more details.</p>
                    </div>
                  }
                />
                <div style={{ marginTop: "20px" }}>
                  <CodeBlock
                    code={`<Popover 
  trigger={<Button>Click</Button>}
  content={<div>Popover content</div>}
  position="bottom"
/>`}
                  />
                </div>
              </CardBody>
            </Card>
          </div>
        )}

        {/* Navigation Section */}
        {selectedNav === "navigation" && (
          <div className="section">
            <Card className="component-card">
              <CardHeader>Breadcrumb</CardHeader>
              <CardBody>
                <Breadcrumb items={breadcrumbItems} />
                <div style={{ marginTop: "20px" }}>
                  <CodeBlock
                    code={`<Breadcrumb 
  items={[
    { label: 'Home', onClick: () => navigate('/') },
    { label: 'Products', onClick: () => navigate('/products') },
    { label: 'Details' }
  ]}
  separator="/"
/>`}
                  />
                </div>
              </CardBody>
            </Card>

            <Card className="component-card">
              <CardHeader>Pagination</CardHeader>
              <CardBody>
                <Pagination
                  currentPage={currentPage}
                  totalPages={10}
                  onPageChange={setCurrentPage}
                />
                <div style={{ marginTop: "20px" }}>
                  <CodeBlock
                    code={`<Pagination 
  currentPage={page}
  totalPages={10}
  onPageChange={setPage}
  maxVisible={5}
/>`}
                  />
                </div>
              </CardBody>
            </Card>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <p>Built with ❤️ for the React community</p>
          <div className="footer-links">
            <a href="#">Documentation</a>
            <a href="#">GitHub</a>
            <a href="#">NPM</a>
            <a href="#">License</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;