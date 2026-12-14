# Instruction-tuning config: resume from the pretrained checkpoint, train on
# <|user|> ... <|dad|> ... <|end|> pairs at a learning rate 10 times lower.
# Before running, copy out-robodad/ckpt.pt into out-robodad-sft/ (the notebook does this).
# Run from the nanoGPT folder:  python train.py config/finetune_robodad.py

out_dir = 'out-robodad-sft'
init_from = 'resume'           # loads out-robodad-sft/ckpt.pt (the copied base model)
dataset = 'robodad_sft'

eval_interval = 100
eval_iters = 50
log_interval = 10
always_save_checkpoint = True  # the base model's best loss was on different data, so always save

wandb_log = False
wandb_project = 'robodad-dad-facts'
wandb_run_name = 'instruction-tune'

gradient_accumulation_steps = 1
batch_size = 32
block_size = 256
dropout = 0.1

# Resuming keeps the step counter, so max_iters is base steps + tuning steps.
# Stop early when samples look good: small data overfits fast.
max_iters = 6000               # 5,000 pretraining steps + 1,000 tuning steps
learning_rate = 1e-4           # about 10 times lower than pretraining
decay_lr = False               # constant rate for a short tuning run

compile = False
