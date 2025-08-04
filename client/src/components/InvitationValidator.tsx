import { useState, useEffect } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/hooks/useLanguage';
import { CheckCircle, XCircle, Loader2, Lock, Unlock } from 'lucide-react';
import { apiRequest, queryClient } from '@/lib/queryClient';

interface InvitationValidatorProps {
  initialCode?: string;
  onValidAccess: () => void;
}

export default function InvitationValidator({ initialCode = '', onValidAccess }: InvitationValidatorProps) {
  const [invitationCode, setInvitationCode] = useState(initialCode);
  const [isValidated, setIsValidated] = useState(false);
  const { toast } = useToast();
  const { language } = useLanguage();

  // Check if we already have a valid session
  useEffect(() => {
    console.log('Checking for existing validation...');
    const validatedCode = localStorage.getItem('validated_invitation');
    console.log('Stored validation code:', validatedCode);
    if (validatedCode) {
      console.log('Found existing validation, granting access');
      setIsValidated(true);
      onValidAccess();
    }
    
    // If initial code is provided, auto-fill it
    if (initialCode && !invitationCode) {
      console.log('Setting initial code:', initialCode);
      setInvitationCode(initialCode);
    }
  }, [onValidAccess, initialCode, invitationCode]);

  // Validate invitation code
  const validateMutation = useMutation({
    mutationFn: async (code: string) => {
      console.log('Validating invitation code:', code);
      const response = await apiRequest(`/api/invitations/validate/${code}`);
      console.log('Validation response:', response);
      return response;
    },
    onSuccess: async (data) => {
      setIsValidated(true);
      localStorage.setItem('validated_invitation', invitationCode);
      
      toast({
        title: language === 'de' ? '✅ Einladung gültig!' : '✅ Invitation Valid!',
        description: data.invitation.description || 
          (language === 'de' ? 'Willkommen bei STG Afro Lounge!' : 'Welcome to STG Afro Lounge!'),
      });
      
      // Use the invitation (increment usage count)
      try {
        await apiRequest(`/api/invitations/use/${invitationCode}`, {
          method: 'POST'
        });
        console.log('Invitation usage incremented');
      } catch (error) {
        console.warn('Failed to increment invitation usage:', error);
      }
      
      onValidAccess();
    },
    onError: (error: any) => {
      toast({
        title: language === 'de' ? '❌ Ungültige Einladung' : '❌ Invalid Invitation',
        description: error.message || 
          (language === 'de' ? 'Der Einladungscode ist ungültig oder abgelaufen.' : 'The invitation code is invalid or expired.'),
        variant: 'destructive',
      });
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!invitationCode.trim()) {
      toast({
        title: language === 'de' ? 'Fehler' : 'Error',
        description: language === 'de' ? 'Bitte geben Sie einen Einladungscode ein.' : 'Please enter an invitation code.',
        variant: 'destructive',
      });
      return;
    }
    validateMutation.mutate(invitationCode.trim().toUpperCase());
  };

  if (isValidated) {
    console.log('InvitationValidator: Already validated, hiding component');
    return null;
  }

  console.log('InvitationValidator: Rendering validation form');

  return (
    <div className="min-h-screen bg-restaurant-bg flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto w-16 h-16 bg-restaurant-primary rounded-full flex items-center justify-center mb-4">
            <Lock className="w-8 h-8 text-white" />
          </div>
          <CardTitle className="text-2xl font-bold text-restaurant-primary">
            {language === 'de' ? 'Einladung erforderlich' : 'Invitation Required'}
          </CardTitle>
          <CardDescription>
            {language === 'de' 
              ? 'Geben Sie Ihren Einladungscode ein, um auf STG Afro Lounge zuzugreifen'
              : 'Enter your invitation code to access STG Afro Lounge'
            }
          </CardDescription>
        </CardHeader>
        
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="invitation-code">
                {language === 'de' ? 'Einladungscode' : 'Invitation Code'}
              </Label>
              <Input
                id="invitation-code"
                type="text"
                value={invitationCode}
                onChange={(e) => setInvitationCode(e.target.value.toUpperCase())}
                placeholder={language === 'de' ? 'Z.B. STG2025' : 'e.g. STG2025'}
                className="text-center text-lg font-mono tracking-wider"
                maxLength={20}
                autoFocus
              />
            </div>
            
            <Button 
              type="submit" 
              className="w-full"
              disabled={validateMutation.isPending || !invitationCode.trim()}
            >
              {validateMutation.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  {language === 'de' ? 'Überprüfung...' : 'Validating...'}
                </>
              ) : (
                <>
                  <Unlock className="w-4 h-4 mr-2" />
                  {language === 'de' ? 'Zugang freischalten' : 'Unlock Access'}
                </>
              )}
            </Button>
          </form>
          
          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <h4 className="font-semibold text-sm text-gray-700 mb-2">
              {language === 'de' ? 'Häufige Codes:' : 'Common Codes:'}
            </h4>
            <div className="space-y-1 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>STG2025</span>
                <span className="text-green-600">
                  {language === 'de' ? 'Haupteinladung' : 'Main invitation'}
                </span>
              </div>
              <div className="flex justify-between">
                <span>WELCOME</span>
                <span className="text-blue-600">
                  {language === 'de' ? 'Willkommenscode' : 'Welcome code'}
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}