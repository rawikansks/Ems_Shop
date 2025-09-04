import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Database, Languages, Package } from 'lucide-react';
import LanguageSwitcher from '../components/LanguageSwitcher';

const Index: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      {/* Header */}
      <header className="border-b border-border bg-card/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <Database className="h-8 w-8 text-primary" />
              <h1 className="text-xl font-bold text-foreground">Management System</h1>
            </div>
            <LanguageSwitcher />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-4xl font-bold text-foreground">
              Welcome to Management System
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A comprehensive management solution with bilingual support (Thai/English)
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
            {/* Station Management Card */}
            <Link
              to="/stations"
              className="
                group p-8 rounded-xl border border-border
                bg-card hover:bg-accent/50
                transition-all duration-300 ease-out
                hover:shadow-lg hover:shadow-primary/10
                hover:border-primary/20
              "
            >
              <div className="space-y-4">
                <div className="flex items-center justify-center w-16 h-16 mx-auto rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <Database className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold text-foreground">
                  {t('stations')}
                </h3>
                <p className="text-muted-foreground">
                  Manage station records with full CRUD operations, search, and special actions like rename and relocate.
                </p>
              </div>
            </Link>

            {/* BOM Management Card */}
            <Link
              to="/boms"
              className="
                group p-8 rounded-xl border border-border
                bg-card hover:bg-accent/50
                transition-all duration-300 ease-out
                hover:shadow-lg hover:shadow-primary/10
                hover:border-primary/20
              "
            >
              <div className="space-y-4">
                <div className="flex items-center justify-center w-16 h-16 mx-auto rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <Package className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold text-foreground">
                  {t('boms')}
                </h3>
                <p className="text-muted-foreground">
                  Manage Bill of Materials with product codes, revisions, material items, and comprehensive item management.
                </p>
              </div>
            </Link>
          </div>

          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground mt-16">
            <Languages className="h-4 w-4" />
            <span>Supports Thai and English languages</span>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
