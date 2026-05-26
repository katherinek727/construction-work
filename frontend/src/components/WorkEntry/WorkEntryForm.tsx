import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { X, Save, Calendar, User, HardHat, Ruler, FileText, Sparkles } from 'lucide-react';
import { useWorkEntry, useCreateWorkEntry, useUpdateWorkEntry, useWorkTypes } from '../../hooks/useWorkEntries';
import Button from '../UI/Button';
import Input from '../UI/Input';
import Select from '../UI/Select';

const workEntrySchema = z.object({
  workDate: z.string().min(1, 'Work date is required'),
  workTypeId: z.string().min(1, 'Work type is required'),
  volume: z.string().min(1, 'Volume is required').refine(val => !isNaN(parseFloat(val)) && parseFloat(val) > 0, {
    message: 'Volume must be a positive number',
  }),
  unit: z.string().min(1, 'Unit is required'),
  workerName: z.string().min(2, 'Worker name must be at least 2 characters').max(100, 'Worker name is too long'),
  description: z.string().max(500, 'Description is too long').optional(),
});

type WorkEntryFormData = z.infer<typeof workEntrySchema>;

interface WorkEntryFormProps {
  entryId?: string | null;
  onClose: () => void;
  onSuccess: () => void;
}

const WorkEntryForm: React.FC<WorkEntryFormProps> = ({
  entryId,
  onClose,
  onSuccess,
}) => {
  const isEditing = !!entryId;
  
  const { data: existingEntry, isLoading: isLoadingEntry } = useWorkEntry(entryId || '');
  const { data: workTypes, isLoading: isLoadingTypes } = useWorkTypes();
  const createMutation = useCreateWorkEntry();
  const updateMutation = useUpdateWorkEntry();
  
  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<WorkEntryFormData>({
    resolver: zodResolver(workEntrySchema),
    defaultValues: {
      workDate: new Date().toISOString().split('T')[0], // YYYY-MM-DD format for date input
      workTypeId: '', // Will be set when work types are loaded
      volume: '0',
      unit: 'м³',
      workerName: '',
      description: '',
    },
  });
  
  // Set form values when editing
  useEffect(() => {
    if (existingEntry && isEditing) {
      reset({
        workDate: existingEntry.workDate.split('T')[0], // Convert ISO string to YYYY-MM-DD for date input
        workTypeId: existingEntry.workTypeId,
        volume: existingEntry.volume.toString(),
        unit: existingEntry.unit,
        workerName: existingEntry.workerName,
        description: existingEntry.description || '',
      });
    }
  }, [existingEntry, isEditing, reset]);
  
  // Set default work type when work types are loaded
  useEffect(() => {
    if (workTypes && workTypes.length > 0 && !watch('workTypeId')) {
      setValue('workTypeId', workTypes[0].id);
      setValue('unit', workTypes[0].unit);
    }
  }, [workTypes, setValue, watch]);

  // Update unit when work type changes
  const selectedWorkTypeId = watch('workTypeId');
  useEffect(() => {
    if (selectedWorkTypeId && workTypes) {
      const selectedType = workTypes.find(type => type.id === selectedWorkTypeId);
      if (selectedType) {
        setValue('unit', selectedType.unit);
      }
    }
  }, [selectedWorkTypeId, workTypes, setValue]);
  
  const onSubmit = async (data: WorkEntryFormData) => {
    console.log('Form submitted with data:', data);
    try {
      const volumeNumber = parseFloat(data.volume);
      // Convert date to ISO string (YYYY-MM-DDTHH:mm:ss.sssZ)
      const workDate = data.workDate ? new Date(data.workDate + 'T00:00:00.000Z').toISOString() : new Date().toISOString();
      
      console.log('Processed data:', { ...data, workDate, volume: volumeNumber });
      
      if (isEditing && entryId) {
        console.log('Updating entry:', entryId);
        await updateMutation.mutateAsync({
          id: entryId,
          data: {
            ...data,
            workDate,
            volume: volumeNumber,
          },
        });
      } else {
        console.log('Creating new entry');
        await createMutation.mutateAsync({
          ...data,
          workDate,
          volume: volumeNumber,
        });
      }
      console.log('Form submission successful');
      
      // Form reset (only for new entry creation)
      if (!isEditing) {
        reset({
          workDate: new Date().toISOString().split('T')[0],
          workTypeId: workTypes && workTypes.length > 0 ? workTypes[0].id : '',
          volume: '0',
          unit: workTypes && workTypes.length > 0 ? workTypes[0].unit : 'м³',
          workerName: '',
          description: '',
        });
      }
      
      onSuccess();
    } catch (error) {
      console.error('Error saving work entry:', error);
      // Show error to user
      alert(`Error saving work entry: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };
  
  const workTypeOptions = workTypes?.map(type => ({
    value: type.id,
    label: type.name,
  })) || [];
  
  console.log('Form - workTypes:', workTypes, 'workTypeOptions:', workTypeOptions, 'isLoadingTypes:', isLoadingTypes);
  
  const unitOptions = [
    { value: 'м³', label: 'Cubic meters (m³)' },
    { value: 'м²', label: 'Square meters (m²)' },
    { value: 'м', label: 'Meters (m)' },
    { value: 'кг', label: 'Kilograms (kg)' },
    { value: 'т', label: 'Tons (t)' },
    { value: 'шт', label: 'Pieces (pcs)' },
  ];
  
  if (isLoadingEntry || isLoadingTypes) {
    return (
      <div className="p-8">
        <div className="flex items-center justify-center py-12">
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-primary-400 to-secondary-400 rounded-full blur-xl opacity-20"></div>
            <div className="relative animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
          </div>
          <span className="ml-4 text-neutral-600 font-sans">Loading form...</span>
        </div>
      </div>
    );
  }
  
  return (
    <div className="p-8">
      {/* Header with decorative elements */}
      <div className="relative mb-8">
        <div className="absolute -top-4 -left-4 w-16 h-16 bg-primary-200/20 rounded-full blur-xl"></div>
        <div className="absolute -top-6 right-6 w-20 h-20 bg-secondary-200/20 rounded-full blur-xl"></div>
        
        <div className="relative flex items-center justify-between">
          <div>
            <div className="flex items-center space-x-3 mb-3">
              <div className="p-2 bg-gradient-to-r from-primary-100 to-secondary-100 rounded-lg">
                <Sparkles className="h-5 w-5 text-primary-600" />
              </div>
              <h2 className="text-2xl font-elegant font-bold text-neutral-900">
                {isEditing ? 'Edit Work Entry' : 'New Work Entry'}
              </h2>
            </div>
            <p className="text-neutral-600 font-sans">
              {isEditing ? 'Update the work entry details' : 'Create a new work record with precision'}
            </p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            icon={X}
            onClick={onClose}
            className="hover:bg-neutral-100"
          >
            Close
          </Button>
        </div>
      </div>
      
      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input
            label="Work Date"
            type="date"
            icon={Calendar}
            error={errors.workDate?.message}
            {...register('workDate')}
            required
          />
          
          {isLoadingTypes ? (
            <div style={{ marginBottom: '1rem' }}>
              <label style={{
                display: 'block',
                fontSize: '0.875rem',
                fontWeight: 500,
                color: '#525252',
                marginBottom: '0.375rem',
                fontFamily: "'Inter', system-ui, sans-serif",
              }}>
                Work Type
                <span style={{ color: '#ef4444', marginLeft: '0.25rem' }}>*</span>
              </label>
              <div style={{
                padding: '0.75rem 1rem',
                fontSize: '0.875rem',
                color: '#a3a3a3',
                backgroundColor: 'rgba(255, 255, 255, 0.8)',
                border: '1px solid #e5e5e5',
                borderRadius: '0.75rem',
                fontFamily: "'Inter', system-ui, sans-serif",
              }}>
                Loading work types...
              </div>
            </div>
          ) : workTypeOptions.length === 0 ? (
            <div style={{ marginBottom: '1rem' }}>
              <label style={{
                display: 'block',
                fontSize: '0.875rem',
                fontWeight: 500,
                color: '#525252',
                marginBottom: '0.375rem',
                fontFamily: "'Inter', system-ui, sans-serif",
              }}>
                Work Type
                <span style={{ color: '#ef4444', marginLeft: '0.25rem' }}>*</span>
              </label>
              <div style={{
                padding: '0.75rem 1rem',
                fontSize: '0.875rem',
                color: '#ef4444',
                backgroundColor: 'rgba(254, 226, 226, 0.8)',
                border: '1px solid #fecaca',
                borderRadius: '0.75rem',
                fontFamily: "'Inter', system-ui, sans-serif",
              }}>
                No work types available. Please check the backend connection.
              </div>
            </div>
          ) : (
            <Select
              label="Work Type"
              icon={HardHat}
              options={workTypeOptions}
              error={errors.workTypeId?.message}
              {...register('workTypeId')}
              required
            />
          )}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input
            label="Volume"
            type="number"
            step="0.01"
            min="0"
            icon={Ruler}
            error={errors.volume?.message}
            {...register('volume')}
            required
          />
          
          <Select
            label="Unit"
            options={unitOptions}
            error={errors.unit?.message}
            {...register('unit')}
            required
          />
        </div>
        
        <Input
          label="Worker Name"
          icon={User}
          placeholder="Enter worker or foreman name"
          error={errors.workerName?.message}
          {...register('workerName')}
          required
        />
        
        <div style={{ marginBottom: '1.5rem' }}>
          <label style={{
            display: 'block',
            fontSize: '0.875rem',
            fontWeight: 500,
            color: '#525252',
            marginBottom: '0.375rem',
            fontFamily: "'Inter', system-ui, sans-serif",
          }}>
            Description
            <span style={{ color: '#a3a3a3', fontSize: '0.875rem', fontWeight: 'normal', marginLeft: '0.25rem' }}>
              (Optional)
            </span>
          </label>
          <div style={{ position: 'relative' }}>
            <FileText style={{
              position: 'absolute',
              left: '1rem',
              top: '1rem',
              height: '1.25rem',
              width: '1.25rem',
              color: '#a3a3a3',
            }} />
            <textarea
              style={{
                width: '100%',
                padding: '0.75rem 1rem',
                paddingLeft: '0.75rem',
                fontSize: '0.875rem',
                lineHeight: '1.25rem',
                color: '#171717',
                backgroundColor: 'rgba(255, 255, 255, 0.8)',
                border: `1px solid ${errors.description ? '#ef4444' : '#e5e5e5'}`,
                borderRadius: '0.75rem',
                outline: 'none',
                transition: 'all 0.2s ease',
                fontFamily: "'Inter', system-ui, sans-serif",
                backdropFilter: 'blur(8px)',
                minHeight: '120px',
                resize: 'vertical',
              }}
              placeholder="Add any additional details about the work..."
              {...register('description')}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = errors.description ? '#ef4444' : '#a855f7';
                e.currentTarget.style.boxShadow = `0 0 0 3px ${errors.description ? 'rgba(239, 68, 68, 0.1)' : 'rgba(168, 85, 247, 0.1)'}`;
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = errors.description ? '#ef4444' : '#e5e5e5';
                e.currentTarget.style.boxShadow = 'none';
              }}
            />
          </div>
          {errors.description?.message && (
            <p style={{
              fontSize: '0.75rem',
              color: '#ef4444',
              marginTop: '0.25rem',
              fontFamily: "'Inter', system-ui, sans-serif",
            }}>{errors.description.message}</p>
          )}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: '0.5rem',
          }}>
            <p style={{
              fontSize: '0.75rem',
              color: '#a3a3a3',
              fontFamily: "'Inter', system-ui, sans-serif",
            }}>
              Maximum 500 characters
            </p>
            <p style={{
              fontSize: '0.75rem',
              fontFamily: "'Inter', system-ui, sans-serif",
              color: (watch('description')?.length || 0) > 450 ? '#d97706' : '#a3a3a3',
            }}>
              Current: {watch('description')?.length || 0}/500
            </p>
          </div>
        </div>
        
        {/* Preview - Elegant Card */}
        <div style={{
          backgroundColor: 'rgba(255, 255, 255, 0.8)',
          backdropFilter: 'blur(8px)',
          borderRadius: '1rem',
          padding: '1.5rem',
          boxShadow: '0 2px 20px -3px rgba(0, 0, 0, 0.05), 0 10px 15px -2px rgba(0, 0, 0, 0.03)',
          border: '1px solid rgba(255, 255, 255, 0.5)',
          marginBottom: '1.5rem',
        }}>
          <h3 style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontWeight: 600,
            color: '#171717',
            fontSize: '1.125rem',
            marginBottom: '1rem',
          }}>Preview</h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '1.25rem',
            fontSize: '0.875rem',
          }}>
            <div>
              <p style={{
                color: '#a3a3a3',
                fontFamily: "'Inter', system-ui, sans-serif",
                fontSize: '0.875rem',
                marginBottom: '0.25rem',
              }}>Date</p>
              <p style={{
                fontWeight: 500,
                color: '#171717',
                fontFamily: "'Inter', system-ui, sans-serif",
                fontSize: '0.875rem',
              }}>
                {watch('workDate') || '—'}
              </p>
            </div>
            <div>
              <p style={{
                color: '#a3a3a3',
                fontFamily: "'Inter', system-ui, sans-serif",
                fontSize: '0.875rem',
                marginBottom: '0.25rem',
              }}>Work Type</p>
              <p style={{
                fontWeight: 500,
                color: '#171717',
                fontFamily: "'Inter', system-ui, sans-serif",
                fontSize: '0.875rem',
              }}>
                {(() => {
                  const selectedWorkTypeId = watch('workTypeId');
                  console.log('Preview - selectedWorkTypeId:', selectedWorkTypeId, 'workTypes:', workTypes);
                  if (!selectedWorkTypeId) return '—';
                  
                  // Find work type from API data
                  const workTypeFromApi = workTypes?.find(t => t.id === selectedWorkTypeId);
                  console.log('Preview - found work type:', workTypeFromApi);
                  return workTypeFromApi ? workTypeFromApi.name : '—';
                })()}
              </p>
            </div>
            <div>
              <p style={{
                color: '#a3a3a3',
                fontFamily: "'Inter', system-ui, sans-serif",
                fontSize: '0.875rem',
                marginBottom: '0.25rem',
              }}>Volume</p>
              <p style={{
                fontWeight: 500,
                color: '#171717',
                fontFamily: "'Inter', system-ui, sans-serif",
                fontSize: '0.875rem',
              }}>
                {(() => {
                  const volume = watch('volume') || '0';
                  const unit = watch('unit') || '—';
                  const volumeNum = parseFloat(volume);
                  const formattedVolume = !isNaN(volumeNum) ? volumeNum.toLocaleString('ru-RU', {
                    minimumFractionDigits: 0,
                    maximumFractionDigits: 2
                  }) : volume;
                  
                  const formattedUnit = unit === 'м³' ? 'm³' : 
                                       unit === 'м²' ? 'm²' : 
                                       unit === 'м' ? 'm' : 
                                       unit === 'кг' ? 'kg' : 
                                       unit === 'т' ? 't' : 
                                       unit === 'шт' ? 'pcs' : 
                                       unit;
                  
                  return `${formattedVolume} ${formattedUnit}`;
                })()}
              </p>
            </div>
            <div>
              <p style={{
                color: '#a3a3a3',
                fontFamily: "'Inter', system-ui, sans-serif",
                fontSize: '0.875rem',
                marginBottom: '0.25rem',
              }}>Worker</p>
              <p style={{
                fontWeight: 500,
                color: '#171717',
                fontFamily: "'Inter', system-ui, sans-serif",
                fontSize: '0.875rem',
              }}>
                {watch('workerName') || '—'}
              </p>
            </div>
          </div>
        </div>
        
        {/* Form Actions */}
        <div style={{
          display: 'grid',
          flexDirection: 'column',
          gap: '1rem',
          paddingTop: '2rem',
          borderTop: '1px solid rgba(255, 255, 255, 0.3)',
          justifyContent: 'right'
        }}>
          <div style={{
            fontSize: '0.875rem',
            color: '#525252',
            fontFamily: "'Inter', system-ui, sans-serif",
            textAlign: 'right'
          }}>
            {isEditing ? 'Update existing work entry' : 'Create new work entry record'}
          </div>
          
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
          }}>
            <Button
              variant="outline"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            
            <Button
              type="submit"
              icon={Save}
              loading={isSubmitting}
              disabled={isSubmitting || isLoadingTypes || workTypeOptions.length === 0}
            >
              {isEditing ? 'Update Entry' : 'Save Entry'}
            </Button>
          </div>
        </div>
      </form>
      
      {/* Validation Summary */}
      {Object.keys(errors).length > 0 && (
        <div style={{
          marginTop: '2rem',
          padding: '1.5rem',
          background: 'linear-gradient(to right, #fef2f2, #fee2e2)',
          border: '2px solid #fecaca',
          borderRadius: '1rem',
          boxShadow: '0 4px 20px -2px rgba(239, 68, 68, 0.1)',
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            marginBottom: '1rem',
          }}>
            <div style={{
              width: '1.5rem',
              height: '1.5rem',
              borderRadius: '50%',
              backgroundColor: '#ef4444',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}>
              <span style={{
                color: 'white',
                fontSize: '0.75rem',
                fontWeight: 'bold',
              }}>!</span>
            </div>
            <h4 style={{
              fontWeight: 600,
              color: '#991b1b',
              fontFamily: "'Inter', system-ui, sans-serif",
              fontSize: '1rem',
            }}>Please fix the following errors:</h4>
          </div>
          <ul style={{
            fontSize: '0.875rem',
            color: '#b91c1c',
            listStyle: 'none',
            padding: 0,
            margin: 0,
          }}>
            {Object.entries(errors).map(([field, error]) => (
              <li key={field} style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '0.75rem',
                marginBottom: '0.75rem',
                padding: '0.75rem',
                backgroundColor: 'rgba(254, 202, 202, 0.3)',
                borderRadius: '0.5rem',
              }}>
                <div style={{
                  height: '0.5rem',
                  width: '0.5rem',
                  borderRadius: '50%',
                  backgroundColor: '#ef4444',
                  marginTop: '0.375rem',
                  flexShrink: 0,
                }}></div>
                <span style={{
                  fontFamily: "'Inter', system-ui, sans-serif",
                }}>
                  <span style={{
                    textTransform: 'capitalize',
                    fontWeight: 600,
                  }}>{field.replace(/([A-Z])/g, ' $1').toLowerCase()}</span>: {error.message}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default WorkEntryForm;